import type { ReactNode } from 'react';
import { usePermission } from './usePermission';

// Two separate prop shapes are needed to enforce the relationship between resource and condition at the type level. If
// you pass one, you must pass the other.

// Shape 1:
// Instance-level check. resource and a matching condition are both required.
type CanWithResource<R> = {
  action: string;
  resource: R;
  condition: (resource: R) => boolean;
  children: ReactNode;
};

// Shape 2:
// Type-level check. Resource is forbidden (`never`), condition is optional. `resource?: never` means the prop cannot be
// passed at all in this shape, which is stronger than `resource?: undefined`.
type CanWithoutResource = {
  action: string;
  resource?: never;
  condition?: () => boolean;
  children: ReactNode;
};

// The union of both shapes. TypeScript treats Can as accepting either one.
type CanProps<R> = CanWithResource<R> | CanWithoutResource;

// Type Predicate:
// The return type `props is CanWithResource<R>` is a promise to TypeScript: "When this returns true, props is
// definitely CanWithResource<R>." This is needed because `'resource' in props` alone doesn't reliably narrow a union
// where one member has `resource?: never`.
function hasResource<R>(props: CanProps<R>): props is CanWithResource<R> {
  return 'resource' in props;
}

// R is inferred from whatever is passed as `resource`. If no `resource` is passed, `R` is unused and `condition` stays
// as `() => boolean`.
export function Can<R>(props: CanProps<R>) {
  // Normalize both shapes into a no-arg condition so `usePermission` can be called unconditionally (calling hooks inside
  // conditionals is not allowed in React). If `resource` was provided, wrap it in a closure so it gets passed to
  // `condition` at call time.
  const condition = hasResource(props)
    ? () => props.condition(props.resource)
    : props.condition;

  const allowed = usePermission(props.action, condition);

  return allowed ? <>{props.children}</> : null;
}

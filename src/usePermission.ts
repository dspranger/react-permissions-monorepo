import { usePermissionsContext } from './PermissionsContext';

// Overload 1:
// Type-level check. No resource. Optional no-arg condition.
export function usePermission(
  action: string,
  condition?: () => boolean,
): boolean;

// Overload 2:
// Instance-level check. the type of R is inferred from resource.
// Optional condition receives it as an argument.
export function usePermission<R>(
  action: string,
  resource: R,
  condition: (resource: R) => boolean,
): boolean;

// Function implementation:
// TypeScript hides this signature from callers, only the overloads above are public
export function usePermission<R>(
  action: string,
  resourceOrCondition?: R | (() => boolean),
  condition?: (resource: R) => boolean,
): boolean {
  const permissions = usePermissionsContext();

  if (permissions === null)
    throw new Error('usePermission must be used within a PermissionsProvider');

  if (!permissions.includes(action)) return false;

  if (resourceOrCondition === undefined) return true;

  // resourceOrCondition is a function, this is overload 1's condition being passed in the second slot.
  // Cast needed because typeof can't narrow `R | (() => boolean)` to `() => boolean on its own.
  if (typeof resourceOrCondition === 'function')
    return (resourceOrCondition as () => boolean)();

  // resourceOrCondition is a resource. Pass it to condition, or allow if no condition was given.
  return condition !== undefined ? condition(resourceOrCondition) : true;
}

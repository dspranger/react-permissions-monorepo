import type { ReactNode } from 'react';
import { usePermission } from './usePermission';

type CanProps = {
  action: string;
  condition?: () => boolean;
  children: ReactNode;
};

export function Can({ action, condition, children }: CanProps) {
  const allowed = usePermission(action, condition);

  return allowed ? <>{children}</> : null;
}

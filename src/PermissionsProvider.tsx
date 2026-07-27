import { PermissionsContext } from './PermissionsContext';
import type { ReactNode } from 'react';

type PermissionsProviderProps = {
  permissions: string[];
  children: ReactNode;
};

export function PermissionsProvider({
  permissions,
  children,
}: PermissionsProviderProps) {
  return (
    <PermissionsContext.Provider value={permissions}>
      {children}
    </PermissionsContext.Provider>
  );
}

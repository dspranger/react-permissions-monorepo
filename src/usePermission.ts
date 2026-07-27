import { usePermissionsContext } from './PermissionsContext';

export function usePermission(
  action: string,
  condition?: () => boolean,
): boolean {
  const permissions = usePermissionsContext();

  if (permissions === null)
    throw new Error('usePermission must be used within a PermissionsProvider');

  if (!permissions.includes(action)) return false;

  if (condition !== undefined) return condition();

  return true;
}

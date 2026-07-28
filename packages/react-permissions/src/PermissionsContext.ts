import { createContext, useContext } from 'react';

// string[] | null — null lets the hook detect a missing PermissionsProvider
// and throw a clear error rather than silently returning an empty array.
export const PermissionsContext = createContext<string[] | null>(null);

// Pre-bound hook — call this inside components instead of useContext directly
export const usePermissionsContext = () => useContext(PermissionsContext);

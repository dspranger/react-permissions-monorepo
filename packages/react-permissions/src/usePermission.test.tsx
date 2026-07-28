import { renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { ReactNode } from 'react';
import { PermissionsProvider } from './PermissionsProvider';
import { usePermission } from './usePermission';

// Creates a wrapper component that provides permissions to the hook under test.
// Takes the permission list as an argument so each test can supply its own.

function makeWrapper(permissions: string[]) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <PermissionsProvider permissions={permissions}>
        {children}
      </PermissionsProvider>
    );
  };
}

describe('usePermission', () => {
  it('returns true when the action is in the permission list', () => {
    const { result } = renderHook(() => usePermission('post:edit'), {
      wrapper: makeWrapper(['post:edit']),
    });
    expect(result.current).toBe(true);
  });

  it('returns false when the action is not in the permissions list', () => {
    const { result } = renderHook(() => usePermission('post:delete'), {
      wrapper: makeWrapper(['post:edit']),
    });
    expect(result.current).toBe(false);
  });

  it('returns true when action is in the list and condition returns true', () => {
    const { result } = renderHook(
      () => usePermission('post:edit', () => true),
      { wrapper: makeWrapper(['post:edit']) },
    );
    expect(result.current).toBe(true);
  });

  it('returns false when action is in the list but condition returns false', () => {
    const { result } = renderHook(
      () => usePermission('post:edit', () => false),
      { wrapper: makeWrapper(['post:edit']) },
    );
    expect(result.current).toBe(false);
  });

  it('throws when used outside a PermissionsProvider', () => {
    expect(() => {
      return renderHook(() => usePermission('post:edit'));
    }).toThrow('usePermission must be used within a PermissionsProvider');
  });

  it('returns true when action is in the list and resource condition returns true', () => {
    const post = { authorId: 'user-1' };
    const { result } = renderHook(
      () => usePermission('post:edit', post, (p) => p.authorId === 'user-1'),
      { wrapper: makeWrapper(['post:edit']) },
    );
    expect(result.current).toBe(true);
  });

  it('returns false when action is in the list but resource condition returns false', () => {
    const post = { authorId: 'user-2' };
    const { result } = renderHook(
      () => usePermission('post:edit', post, (p) => p.authorId === 'user-1'),
      { wrapper: makeWrapper(['post:edit']) },
    );
    expect(result.current).toBe(false);
  });
});

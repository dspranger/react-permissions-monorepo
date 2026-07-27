import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Can } from './Can';
import { PermissionsProvider } from './PermissionsProvider';
import type { ReactNode } from 'react';

//Wraps the component under test in a PermissionsProvider with the given permissions.
function renderWithPermissions(permissions: string[], ui: ReactNode) {
  return render(
    <PermissionsProvider permissions={permissions}>{ui}</PermissionsProvider>,
  );
}

describe('Can', () => {
  it('renders children when the action is in the permissions list', () => {
    renderWithPermissions(
      ['post:edit'],
      <Can action="post:edit">
        <span>edit button</span>
      </Can>,
    );
    expect(screen.getByText('edit button')).toBeInTheDocument();
  });

  it('renders nothing when the action is not in the permissions list', () => {
    renderWithPermissions(
      ['post:edit'],
      <Can action="post:delete">
        <span>delete button</span>
      </Can>,
    );
    expect(screen.queryByText('delete button')).not.toBeInTheDocument();
  });

  it('renders children when the action is in the permissions list and condition returns true', () => {
    renderWithPermissions(
      ['post:edit'],
      <Can action="post:edit" condition={() => true}>
        <span>edit button</span>
      </Can>,
    );
    expect(screen.getByText('edit button')).toBeInTheDocument();
  });

  it('renders nothing when the action is in the permissions list but condition returns false', () => {
    renderWithPermissions(
      ['post:edit'],
      <Can action="post:edit" condition={() => false}>
        <span>edit button</span>
      </Can>,
    );
    expect(screen.queryByText('edit button')).not.toBeInTheDocument();
  });
});

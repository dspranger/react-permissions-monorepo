# @dspranger/react-permissions

Action-based permission checking for React.

## Overview

`@dspranger/react-permissions` lets you check user permissions in React components and hooks. You supply a list of permission strings (from your auth system, API, or wherever) via a provider, then check against them anywhere in your component tree.

Permissions are plain strings. The library doesn't dictate format. A common convention is `resource:action` (e.g. `post:edit`, `comment:delete`) but any string works.

## Installation

```bash
npm install @dspranger/react-permissions -S
```

Requires React 19 or later as a peer dependency.

## Quick Start

```tsx
import { PermissionsProvider, Can, usePermission } from '@dspranger/react-permissions';

const userPermissions = ['post:edit', 'comment:delete'];

function App() {
  return (
    <PermissionsProvider permissions={userPermissions}>
      <Dashboard />
    </PermissionsProvider>
  );
}
```

---

## API

### `<PermissionsProvider>`

Wraps your app (or any subtree) and makes the permissions list available to all descendants.

```tsx
<PermissionsProvider permissions={userPermissions}>
  {children}
</PermissionsProvider>
```

| Prop | Type | Description |
|------|------|-------------|
| `permissions` | `string[]` | The full list of permissions the current user has |
| `children` | `ReactNode` | Your component tree |

---

### `usePermission`

Hook that returns `true` if the current user has the given permission.

**Type-level check:** Does this user have this permission at all?

```tsx
const canEdit = usePermission('post:edit');
```

**Type-level check with condition:** Permission plus an extra check that isn't specific to any resource (e.g. a global flag, feature toggle, or user-level state)   :

```tsx
// App-wide read-only mode
const canEdit = usePermission('post:edit', () => !isReadOnlyMode);

// User must have a verified email to publish
const canPublish = usePermission('post:publish', () => currentUser.emailVerified);
```

**Instance-level check:** Permission plus a check against a specific resource. TypeScript infers the resource type from whatever you pass.

```tsx
const canEdit = usePermission('post:edit', post, (p) => p.authorId === currentUser.id);
```

| Signature | Parameters |
|-----------|-----------|
| `usePermission(action)` | `action: string` |
| `usePermission(action, condition)` | `action: string`, `condition: () => boolean` |
| `usePermission(action, resource, condition)` | `action: string`, `resource: R`, `condition: (resource: R) => boolean` |

Returns `boolean`. Throws if called outside a `<PermissionsProvider>`.

---

### `<Can>`

Component wrapper around `usePermission`. Renders `children` when the check passes, nothing otherwise.

**Type-level check:**

```tsx
<Can action="post:edit">
  <EditButton />
</Can>
```

**Type-level check with condition:** Permission plus a global or user-level check, not tied to any specific resource:

```tsx
<Can action="post:edit" condition={() => !isReadOnlyMode}>
  <EditButton />
</Can>
```

**Instance-level check:**

```tsx
<Can action="post:edit" resource={post} condition={(p) => p.authorId === currentUser.id}>
  <EditButton />
</Can>
```

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `action` | `string` | Yes | The permission string to check |
| `children` | `ReactNode` | Yes | Rendered when the check passes |
| `resource` | `R` | No | A specific resource instance to check against |
| `condition` | `() => boolean` or `(resource: R) => boolean` | No | Extra check run after the action check passes. Required when `resource` is provided. |

> When `resource` is provided, `condition` is required and TypeScript enforces that it accepts the same type as `resource`.

---

## Full Example

```tsx
import { PermissionsProvider, Can, usePermission } from '@dspranger/react-permissions';

type Post = {
  id: string;
  authorId: string;
  title: string;
};

function PostActions({ post, currentUserId }: { post: Post; currentUserId: string }) {
  // Hook for imperative checks
  const canDelete = usePermission(
    'post:delete',
    post,
    (p) => p.authorId === currentUserId,
  );

  return (
    <div>
      {/* Type-level: can this user edit any post? */}
      <Can action="post:edit">
        <button>Edit</button>
      </Can>

      {/* Instance-level via hook */}
      {canDelete && <button>Delete</button>}

      {/* Instance-level via component: own posts only */}
      <Can
        action="post:edit"
        resource={post}
        condition={(p) => p.authorId === currentUserId}
      >
        <button>Edit (owner only)</button>
      </Can>
    </div>
  );
}

function App({ currentUser }: { currentUser: { id: string; permissions: string[] } }) {
  return (
    <PermissionsProvider permissions={currentUser.permissions}>
      <PostActions post={post} currentUserId={currentUser.id} />
    </PermissionsProvider>
  );
}
```

---

## How Permission Strings Work

The library treats permission strings as opaque. It checks whether the string exists in the list, nothing more. The format is entirely up to you:

```ts
// resource:action (most common)
['post:read', 'post:edit', 'comment:delete']

// verb-first
['read:posts', 'edit:posts']

// flat
['edit_posts', 'delete_comments']
```

The `condition` function is where instance-level logic lives. Ownership checks, status checks, or anything else specific to a particular resource. The library passes the resource through to your condition and stays out of the way.

---

## License

ISC

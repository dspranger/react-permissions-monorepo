# react-permissions

Monorepo for `@dspranger/react-permissions`. Action-based permission checking for React.

## Packages

| Package | Description                                                              |
|---------|--------------------------------------------------------------------------|
| [`packages/react-permissions`](packages/react-permissions) | Base Package [README](packages/react-permissions/README.md) for API docs |

## Development

```bash
npm install
```

Installs all workspace dependencies.

### Commands

| Command | What it does |
|---------|-------------|
| `npm run build` | Build all packages |
| `npm test` | Run all tests |
| `npm run typecheck` | Type-check all packages |
| `npm run lint` | Lint all packages |
| `npm run lint:fix` | Lint and auto-fix |
| `npm run format` | Format everything with Prettier |

### Pre-commit

Husky runs lint-staged on commit: ESLint + Prettier on `.ts`/`.tsx`, Prettier on `.js`/`.json`.

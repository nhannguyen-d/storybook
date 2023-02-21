# Publish package to registry

Using Changesets with pnpm

## Setup

To setup changesets on a pnpm workspace, install changesets as a dev dependency in the root of the workspace:

```bash
pnpm add -Dw @changesets/cli
```

Then changesets' init command:

```bash
pnpm changeset init
```

# Publish new version

## Add new changeset

To generate a new changeset, run `pnpm changeset` in the root of the repository. The generated markdown files in the `.changeset` directory should be committed to the repository.
Select following packages:

- @digi-b2b/b2b-bo
- @digi-b2b/b2b-sf
- @digi-b2b/storybook

- @digi-b2b/bo-design-system
- @digi-b2b/design-system
- @digi-b2b/helpers
- @digi-b2b/lint
- @digi-b2b/sdk-core
- @digi-b2b/search
- @digi-b2b/tsconfig
- @digi-b2b/sdk
- @digi-b2b/sdk-sf

## Releasing changes

1. Run `pnpm changeset version`. This will bump the versions of the packages previously specified with `pnpm changeset` (and any dependents of those) and update the changelog files.
2. Run `pnpm install`. This will update the lockfile and rebuild packages.
3. Commit the changes.
4. Run `pnpm ci:publish`. This command will publish all packages that have bumped versions not yet present in the registry.

### References:

1. [Using Changesets with pnpm](https://pnpm.io/using-changesets)

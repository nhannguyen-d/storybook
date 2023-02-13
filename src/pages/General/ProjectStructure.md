# Project structure:

## Features

The following apps/libraries have been implemented:

- React
- NextJS
- TypeScript
- MUI
- React Router
- Prettier
- ESLint

## Digi Container

```
digi-container (r1/develop)
|--.husky
|--config (environment config files)
|--apps
  |--b2b-bo (run BO website)
  |--b2b-sf (run SF website)
  |--storybook (run storybook website)
|--docker
|--packages
  |--b2b-search (includes isolating components for searching in SF)
  |--core (includes isolating components for reusing)
    |--bo-design-system
    |--design-system
    |--helper
  |--sdk (includes endpoints of BO)
  |--sdk-sf (includes endpoints of SF)
|--patches
```

## Storefront

```
b2b-sf
|--.husky
|--config (environment config files)
|--public
|--api
|--components (reused components)
|--constants  (global constants)
|--containers (pages)
|--contexts (global contexts)
|--hooks (global hooks)
|--locales (config localization)
|--model (global typescript model)
|--pages (next routes)
|--routes (config routers)
|--storage (config storage)
|--style (global style)
```

## Backoffice

```
b2b-bo
|--.husky
|--config (environment config files)
|--public
|--src
  |--api
  |--components (reused components)
  |--constants  (global constants)
  |--containers (pages)
  |--contexts (global contexts)
  |--hooks (global hooks)
  |--locales (config localization)
  |--model (global typescript model)
  |--routes (config routers)
  |--storage (config storage)
  |--style (global style)

```

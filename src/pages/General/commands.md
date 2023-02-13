# Command Line Commands

## Update submodule

To update the Git submodules in your workspace with the latest commits on the server:

```Shell
git submodule update --init --recursive
```

Starts the development server.

## Cleaning

```Shell
pnpm reset
```

Reinstall node packages .

## Generators

```Shell
pnpm generate
```

Allows you to auto-generate boilerplate code for common parts of your
application, specifically `sdk`, and `components`, and `containers`,...

## Server

### Development

```Shell
pnpm sf:dev
pnpm bo:dev
pnpm stb:dev
```

Starts the development server and makes your application accessible at
`localhost`. Changes in the application code will be hot-reloaded.

### Production

```Shell
# build
pnpm sf:build
pnpm bo:build
pnpm stb:build

# start
pnpm sf:start
pnpm bo:start
pnpm stb:start
```

Preps your app for deployment. Optimizes and minifies all files, piping them to the `build` folder.

### Bundle size test

```Shell
pnpm sf:analyze
```

## Linting

```Shell
pnpm lint
```

Lints your Typescript and your CSS.

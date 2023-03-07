# Generator

Using Generator

## Setup

In digi-container run:

```bash
pnpm generate
```

When show select option choose item in generate to generate and type name

# Create new Generator

- in packages/core/generators/plops create plop config like sdk
- in plopfile.js import from the newly created file above like import sdk
- in templates create templates like folder when create generate Format .hbs like sdk folder
- in file hbs when pass in a variable like {{ variable }} like file in sdk folder

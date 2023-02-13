# Local setup

### Pre-requisites

1. [NVM and NodeJS](https://github.com/nvm-sh/nvm) installed. (Nodejs v16@latest)
2. Yarn + Pnpm
3. [Fork](https://git-fork.com)
4. Visual Studio Code
5. Make sure you have granted permissions to access all repositories.
6. [Mysql](https://drive.google.com/drive/u/1/folders/1AdGxviyxF_yaiQl5Vh_7pKNm5hVkfr5B) installed.

### Setup digi container

1. Clone `digi-container`

```bash
git clone git@bitbucket.org:DigiCommerceGroup/digi-container.git
```

1. Update submodule

```bash
# Checkout working branch
git checkout r1/develop

# Update submodule
git submodule update --init --recursive

```

3. Install node packages

```bash
pnpm install
```

Start storefront dev server

```bash
pnpm sf:dev
```

Start backoffice dev server

```bash
pnpm bo:dev
```

### Setup CMS

1. Clone `b2b-cms`

```bash
git clone git@bitbucket.org:DigiCommerceGroup/b2b-cms.git
```

2. Install node packages

```bash
git checkout r1/develop
yarn install
```

1. Update `config/database.js`

```
# config/database.js
module.exports = ({ env }) => ({
  connection: {
    client: 'mysql',
    connection: {
      host: env('DATABASE_HOST', '127.0.0.1'),
      port: env.int('DATABASE_PORT', 3306),
      database: env('DATABASE_NAME', 'b2b-cms'),
      user: env('DATABASE_USERNAME', 'root'),
      password: env('DATABASE_PASSWORD', '<your mysql password>'),
      ssl: env.bool('DATABASE_SSL', false),
    },
  },
});

```

4. Update `config/admin.js`

```
# config/admin.js
module.exports = ({ env }) => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET'),
  },
  apiToken: {
    salt: env('API_TOKEN_SALT'),
  },
});

```

5. Update `config/server.js`

```
# config/server.js
module.exports = ({ env }) => ({
  host: env("HOST", "0.0.0.0"),
  port: env.int("PORT", 1337),
  app: {
    keys: env.array("APP_KEYS"),
  },
  cron: {
    enabled: true,
  },
  url: env("", "http://localhost:1337"),
});
```

Start cms dev server

```bash
yarn dev
```

# Deployment

## VPS Ubuntu 20.04

### Pre-requisites

1. [Nginx](https://www.digitalocean.com/community/tutorials/how-to-install-nginx-on-ubuntu-20-04) installed
2. [NVM and NodeJS](https://www.digitalocean.com/community/tutorials/how-to-install-node-js-on-ubuntu-20-04) installed
3. Yarn + Pnpm + Pm2 installed

### Nginx Configuration

Let's make a new config file at `/etc/nginx/config.d/<yourdomain.conf>`

```bash
sudo vi /etc/nginx/config.d/yourdomain.conf
```

Paste in the following configuration block, which is similar to the default, but updated for our new directory and domain name:

```nginx
# Example server

# Storefront
upstream sf-app {
    server 127.0.0.1:7000;
}

# Back office
upstream bo-app {
    server 127.0.0.1:7001;
}

# cms
upstream cms-app {
    server 127.0.0.1:7002;
}

# b2b-be storefront
upstream ws-sf-app {
    server 127.0.0.1:8080;
}

server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://yourdomain.com$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    access_log /var/log/nginx/example-app-access.log;
    error_log /var/log/nginx/example-app-error.log;

    # server_name 172.16.16.118;
    index index.html index.htm;

    ssl_certificate /etc/ssl/legacy-ssl-bundle.crt;
    ssl_certificate_key /etc/ssl/legacy-private.key;
    ssl_session_timeout 1d;
    ssl_session_cache shared:MozSSL:50m; # about 40000 sessions
    ssl_session_tickets off;

    client_max_body_size 24M;
    location /cms/ {
        rewrite ^/cms/?(.*)$ /$1 break;
        proxy_pass http://cms-app;
        proxy_http_version 1.1;
        proxy_set_header X-Forwarded-Host $host;
        proxy_set_header X-Forwarded-Server $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Host $http_host;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "Upgrade";
        proxy_pass_request_headers on;
    }

    # Store front
    location / {
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header Host $http_host;
        proxy_set_header X-NginX-Proxy true;
        proxy_http_version 1.1;
        proxy_ssl_server_name on;
        proxy_ssl_session_reuse off;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_max_temp_file_size 0;
        proxy_pass http://sf-app;
        proxy_redirect off;
        proxy_read_timeout 240s;
    }

    # Back office
    location /backoffice {
        rewrite ^/backoffice/?(.*)$ /$1 break;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header Host $http_host;
        proxy_set_header X-NginX-Proxy true;
        proxy_http_version 1.1;
        proxy_ssl_server_name on;
        proxy_ssl_session_reuse off;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_max_temp_file_size 0;
        proxy_pass http://bo-app;
        proxy_redirect off;
        proxy_read_timeout 240s;
    }

    location /ws {
        rewrite ^/ws/?(.*)$ /$1 break;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header Host $http_host;
        proxy_set_header X-NginX-Proxy true;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_max_temp_file_size 0;
        proxy_pass http://ws-sf-app;
        proxy_redirect off;
        proxy_read_timeout 240s;
    }
}
```

Notice that we’ve updated the server_name to our domain name.

- Ports in use (You can update the ports as your app config):
  - 7000 => Storefront
  - 7001 => Backoffice
  - 7002 => CMS
  - 8080 => Backend

Now that you have our web server installed.

### Setup Apps

First at all, we need create config files for out Storefront, Backoffice, CMS apps.

In your local please create following files:

- **Storefront**: create `.env.dev` and `ecosystem-dev.config.js` at `config` folder
- **Backoffice**: create `.env.dev` and `ecosystem-dev.config.js` at `config` folder
- **CMS**: create `.env`, `ecosystem-dev.config.js`, `admin.js`, `server.js`, `database.js` at `deploy/dev` folder

Clone repositories to server:

- Clone `digi-container` to `/home/ubuntu/source`
- Clone `b2b-cms` to `/home/ubuntu/source`

Create new file `build.sh`

```bash
vi /home/ubuntu/build.sh
chmod +x /home/ubuntu/build.sh # grand execute mode
```

Paste the following content.

```bash
# Variable
BRANCH=r1/develop
WORKING_SOURCE_DIR=/home/ubuntu/source
ENV=dev

# validate branch input
validateBranch()
{
    # check empty branch
    if [ -z $1 ]
    then
        echo "Invalid branch"
        exit 1
    fi
}

pullContainer()
{
    # read -p "Which branch: " branch
    validateBranch $BRANCH
    set -x #echo on
    echo "Pull container"

    cd $WORKING_SOURCE_DIR/digi-container
    git submodule foreach --recursive git reset --hard
    git clean -fd
    git pull
    git checkout $BRANCH
    git pull
    git submodule update --init --recursive
    pnpm install
}

# build storefront
buildSF()
{

    echo "Building Storefront on branch $BRANCH..."

    cd $WORKING_SOURCE_DIR/digi-container/apps/b2b-sf

    rm -rf .next
    pnpm build:$ENV
    pm2 reload config/ecosystem-$ENV.config.js
    set +x #echo off

}

# build backoffice
buildBO()
{
    # read -p "Which branch: " branch
    validateBranch $BRANCH
    echo "Building Backoffice on branch $BRANCH..."

    cd $WORKING_SOURCE_DIR/digi-container/apps/b2b-bo

    rm -rf build
    pnpm build:$ENV
    pm2 reload config/ecosystem-$ENV.config.js
    set +x #echo off
}

# build cms
buildCMS()
{
    # read -p "Which branch: " branch
    validateBranch $BRANCH
    echo "Building CMS on branch $branch..."
    set -x #echo on
    cd $WORKING_SOURCE_DIR/b2b-cms
    git reset --hard
    git clean -fd
    git pull
    git checkout $BRANCH
    git pull
    rm -rf $WORKING_SOURCE_DIR/b2b-cms/config/admin.js
    rm -rf $WORKING_SOURCE_DIR/b2b-cms/config/server.js
    rm -rf $WORKING_SOURCE_DIR/b2b-cms/config/database.js
    rm -rf $WORKING_SOURCE_DIR/b2b-cms/.env
    cp $WORKING_SOURCE_DIR/b2b-cms/deploy/$ENV/.env.$ENV $WORKING_SOURCE_DIR/b2b-cms/.env
    cp $WORKING_SOURCE_DIR/b2b-cms/deploy/$ENV/database.js $WORKING_SOURCE_DIR/b2b-cms/config
    cp $WORKING_SOURCE_DIR/b2b-cms/deploy/$ENV/server.js $WORKING_SOURCE_DIR/b2b-cms/config
    cp $WORKING_SOURCE_DIR/b2b-cms/deploy/$ENV/admin.js $WORKING_SOURCE_DIR/b2b-cms/config
    yarn
    rm -rf .cache build
    yarn build
    pm2 reload ecosystem-$ENV.config.js
    set +x #echo off
}

PS3='Please select server: '
options=("Storefront" "Backoffice" "CMS" "Storefront and Backoffice" "All" "Quit")
select opt in "${options[@]}"
do
    case $opt in
        "Storefront")
            pullContainer
            buildSF
            exit 1
        ;;
        "Backoffice")
            pullContainer
            buildBO
            exit 1
        ;;
        "CMS")
            buildCMS
            exit 1
        ;;
        "Storefront and Backoffice")
            pullContainer
            buildSF
            buildBO
            exit 1
        ;;
        "All")
            pullContainer
            buildSF
            buildBO
            buildCMS
            exit 1
        ;;
        "Quit")
            break
        ;;
        *) echo "invalid option $REPLY";;
    esac
done

```

Note:

- Update `BRANCH` to your branch
- Update `WORKING_SOURCE_DIR` to your working directory
- Update `ENV` to your environment

Run the following command to build our apps

```bash
/home/ubuntu/build.sh
# Select option to build server
```

Open `yourdomain.com` to check your site

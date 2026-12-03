ARG PHP_VERSION=8.2
ARG PHP_BASE_IMAGE=ghcr.io/uniquesca/php-apachemod-prod:${PHP_VERSION}
ARG NODE_VERSION=24

# Node and Yarn are copied from here into the final stage
FROM node:${NODE_VERSION}-slim AS node

FROM ${PHP_BASE_IMAGE} AS php-apache

ENV YARN_CACHE_FOLDER=/yarn/cache/
ENV NVM_DIR=/usr/local/nvm

# Add xdebug and nano
RUN set -eux; \
    apt-get update && apt-get install -y --no-install-recommends nano && rm -rf /var/lib/apt/lists/*; \
	chmod +x /usr/local/bin/install-php-extensions && install-php-extensions xdebug; \
    echo 'SetEnv XDEBUG_MODE ${XDEBUG_MODE}' > /etc/apache2/conf-enabled/environment.conf

COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules /usr/local/lib/node_modules
COPY --from=node /opt /opt

RUN \
    set -eux; \
    ln -s ../lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm; \
    ln -s ../lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx; \
    ln -s /opt/yarn-v*/bin/yarn /usr/local/bin/yarn; \
    node --version; npm --version; yarn --version; \
    \
    # TODO See if we want more persistent cache for Yarn \
    mkdir -p $YARN_CACHE_FOLDER; \
    chmod 777 $YARN_CACHE_FOLDER -Rf; \
    touch /.yarnrc; \
    chmod 666 /.yarnrc; \
    mkdir -p /.npm; \
    chmod 777 /.npm -Rf; \
    \
    # Projects' task.sh scripts that load nvm before running yarn or node keep working. Remove \
    # once none of them does \
    mkdir -p $NVM_DIR; \
    echo 'nvm() { :; }' > $NVM_DIR/nvm.sh;

# Copy CI helper scripts
COPY src/environment.js /usr/local/lib/ci/environment.js
COPY src/config.js /usr/local/lib/ci/config.js
COPY src/package.json /usr/local/lib/ci/package.json

# Install nunjucks
RUN cd /usr/local/lib/ci/ && npm install && npm cache clean --force

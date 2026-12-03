ARG PHP_VERSION=8.2
ARG PHP_BASE_IMAGE=ghcr.io/uniquesca/php-apachefpm-prod:${PHP_VERSION}

FROM ${PHP_BASE_IMAGE} AS php

# Add xdebug and nano
RUN set -eux; \
    apt-get update && apt-get install -y --no-install-recommends nano && rm -rf /var/lib/apt/lists/*; \
	chmod +x /usr/local/bin/install-php-extensions && install-php-extensions xdebug;

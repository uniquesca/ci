ARG PHP_VERSION=8.2
ARG PHP_BASE_IMAGE=ghcr.io/uniquesca/php-apachemod-prod:${PHP_VERSION}

FROM ${PHP_BASE_IMAGE} AS php-apache

# Add xdebug and nano
RUN set -eux; \
    apt-get update && apt-get install -y --no-install-recommends nano && rm -rf /var/lib/apt/lists/*; \
	chmod +x /usr/local/bin/install-php-extensions && install-php-extensions xdebug; \
    echo 'SetEnv XDEBUG_MODE ${XDEBUG_MODE}' > /etc/apache2/conf-enabled/environment.conf

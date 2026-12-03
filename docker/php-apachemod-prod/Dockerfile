ARG PHP_VERSION=8.2
ARG PHP_BASE_IMAGE=php:${PHP_VERSION}-apache-bookworm

FROM ${PHP_BASE_IMAGE} AS php-apache

# First, so a base image missing a security fix fails the build before anything is spent on it
RUN --mount=type=bind,source=docker/php-minimum-version.sh,target=/tmp/php-minimum-version.sh \
    sh /tmp/php-minimum-version.sh

# Set by Buildx to the platform being built
ARG TARGETARCH

# A new value skips the cached layers below, so the packages are upgraded again
ARG PACKAGES_REFRESH

ADD https://github.com/mlocati/docker-php-extension-installer/releases/latest/download/install-php-extensions /usr/local/bin/
ADD https://github.com/aptible/supercronic/releases/latest/download/supercronic-linux-${TARGETARCH} /usr/local/bin/supercronic

COPY docker/php-apachemod-prod/entrypoint.sh /usr/local/bin/uniques-php-entrypoint

ENV COMPOSER_HOME=/.composer/
ENV INSTALL_PHP_EXTENSIONS_NO_DEPS=1

RUN \
    set -eux; \
    \
    # Replace sh with bash \
    rm /bin/sh && ln -s /bin/bash /bin/sh; \
    \
    # Upgrade everything and install additional tools\
    # git, apache2 and patch-applying Composer plugins rely on less, openssh-client, patch and ssl-cert, which only come as recommended packages \
    apt-get update && apt-get upgrade -y && apt-get install -y --no-install-recommends \
      default-mysql-client  \
      jq  \
      zip  \
      unzip \
      git  \
      less \
      logrotate \
      openssh-client \
      patch \
      ssl-cert; \
    rm -rf /var/lib/apt/lists/*; \
    \
    # Apache config \
    a2enmod ssl rewrite headers; \
    \
    # PEAR before 1.10.18 cannot read the chunked responses some of PECL's CDN edges send, and \
    # fails on any extension it downloads. It cannot fetch its own upgrade either, nor check the \
    # upgrade's dependencies, so curl brings the package and --nodeps skips the check \
    curl -fsSL https://pear.php.net/get/PEAR-1.10.18.tgz -o /tmp/pear.tgz; \
    pear upgrade --nodeps /tmp/pear.tgz; \
    rm /tmp/pear.tgz; \
    \
    # PHP config \
	chmod +x /usr/local/bin/install-php-extensions \
    && install-php-extensions \
      dom \
      gettext \
      gd \
      imagick \
      intl \
      opcache \
      pdo_mysql \
      simplexml \
      sockets \
      tidy \
      xml \
      zip; \
    \
    # Add cron (supercronic) and an entrypoint \
    chmod +x /usr/local/bin/uniques-php-entrypoint; \
    chmod +x /usr/local/bin/supercronic; \
    \
    # Add 'll' alias to bash profile for all users \
    echo "alias ll='ls -al'" >> /etc/bash.bashrc;

RUN \
    # Set up Composer \
    mkdir -p $COMPOSER_HOME; \
    chmod 777 $COMPOSER_HOME -Rf;

ENTRYPOINT ["uniques-php-entrypoint"]
CMD ["apache2-foreground"]

# Final touch
EXPOSE 80 443
WORKDIR /var/www/app
LABEL org.opencontainers.image.source=https://github.com/uniquesca/ci

# Uniques CI Changelog

## v1.0.0

* New: created `deploy`, `publish-npm` and `qa-checks` reusable workflows;
* New: created `mysql-import`, `mysql-export` and `update-changelog` reusable actions;

## v1.1.0

* BREAKING: QA checks now uses only explicitly specified secrets (807df62 by George Shestayev)
* Fix: fixed caching dependencies in `publish-npm` packages for the packages without lock file (217ab26 by George Shestayev)
* Fix: fixed caching Composer dependencies for the libraries which don't have lock file (4691894 by George Shestayev)
* New: added sorting resulting changelog (54ec89c by George Shestayev)
* Update: improved changelog generation to handle automated commits and github-generated "co-authored" lines (d9b5a30 by George Shestayev)
* Update: added integration with the `prepare-release` pipeline (4691894 by George Shestayev)
* Update: deploy workflow will remove unindexed files now (9da66ed by George Shestayev)
* Documentation: minor improvement in changelog format, updated readme (87a0358 by George Shestayev)

## v1.1.1

* BREAKING: renamed inputs generate-coverage-badge and coverage-badge-file into generate_coverage_badge and 
* coverage_badge_file for `qa-checks` workflow
* Fix: added missing step input importing DB (includes new `db_dump_file` input) in `qa-checks` workflow

## v1.1.2

* BREAKING: renamed input use-db into use_db for `qa-checks` workflow
* Update: updated steps naming in `qa-checks` workflow

## v1.1.3

* Update: added `db_migration_cmd` to `deploy` workflow

## v1.1.4

* New: created `publish-github-release` action (#4) (81c862d by Ihor Ziubrovskyi)
* Update: updated changelog generation to filter out "Authored-by" records

## v1.1.5

* Fix: fixed npm dependencies installation command in `publish-npm` workflow (bee5494 by George Shestayev)
* Update: added step for updating npm package version to the `publish-npm` action (bee5494 by George Shestayev)

## v1.1.6

* New: added `changelog_path` input to the `prepare-release` workflow (548e407 by George Shestayev)
* Update: added .editorconfig (f1d1af2 by George Shestayev)
* Update: changed cache keys to be exclusive for ci action (f1d1af2 by George Shestayev)
* Update: added descriptions for all inputs and secrets, updated documentation reference (548e407 by George Shestayev)
* Removed: removed `ref` input from `mysql-export` workflow (548e407 by George Shestayev)

## v1.1.7

* Fix: removing input types in the actions as types are not supported (45e1e55 by George Shestayev)
* New: introduced `raw` mode in update-changelog action allowing to just retrieve list of changes (e0c12a8 by George Shestayev)
* New: introduced `attach_dist` input in `publish-github-release` action (8ff9cf1 by George Shestayev)
* New: introduced self workflow to publish releases for the `continuous-integration` repo
* Update: `update-changelog` action won't complain if changelog file doesn't exist (e0c12a8 by George Shestayev)
* Update: `publish-github-release` will use `update-changelog` action in `raw` mode to retrieve body of the release (e0c12a8 by George Shestayev)
* Update: changed actions used in `publish-github-release` - got rid of zip action, changed release to better supported (8ff9cf1 by George Shestayev)

## v1.1.8

* Fix: fixed bug in changelog processing
* Fix: switch to proper access token for publishing releases

## v1.1.9

* New: added `build_command` and `build_path` inputs to `prepare-release` workflow
* New: added NODE_AUTH_TOKEN secret to `prepare-release` workflow
* New: `prepare-release` workflow will install npm and composer dependencies always, so the building process can use them
* Update: improved caching Composer and NPM dependencies in `prepare-release`, `publish-npm` and `qa-checks` workflows
* Update: improved triggers for self-prepare-release workflow

## v1.1.10

* Fix: fixed job name in `publish-npm` workflow (a7640a4 by George Shestayev)
* Update: added additional output for `update-changelog` action to ease up debugging (ed051c4 by George Shestayev)
* Update: added .gitattributes file (7d5307c by George Shestayev)
* Update: cleaning git before committing updates on release preparation (7d5307c by George Shestayev)
* Improved code for changelog generation on github release publication (#5) (7d5307c by George Shestayev)

## v1.1.11

* Fix: fixed `publish-github-release` to properly retrieve changelog (b858448 by George Shestayev)
* Update: improved `update-changelog` action to allow changelog retrieval between any two tags (b858448 by George Shestayev)

## v1.1.12

* Update: improving remote git reset process in `deploy` workflow to be compatible with tags and commit hashes (a78aee8 by George Shestayev)
* Update: improved git commands in `deploy` workflow to fight with divergent branches (8503b1e by George Shestayev)
* Update: turned on xdebug coverage mode in qa-checks CI (2be2d7b by George Shestayev)

## v1.1.13

* Fix: fixed PHP setup code for `qa-checks` (5eee0d8 by George Shestayev)
* New: introduced `prepare-environment` action which parses JSON object and replaces variables in application config (8e9c359 by George Shestayev)

## v2.0.0

* BREAKING: `qa-checks` workflow updated to use `prepare-environment` and `prepare-ci-matrix` actions - ci.json has to be migrated to `_ci_environment.json`
* BREAKING: repository is renamed to uniquesca/ci
* New: introduced `prepare-environment` action which parses JSON object and replaces variables in application config
* New: introduced `prepare-ci-matrix action` allowing to retrieve CI-related environment information from `_ci_environment.json` file
* New: introduced `migrate-db-dump` action allowing to import, migrate and export DB dump
* New: added CI-related classes for better CI framework structure
* Update: `prepare-release` workflow update to use `migrate-db-dump` action

## v2.0.2

* Fix: fixed conditions for composer installation in `prepare-release` workflow
* New: introduced `get-default-ci-environment` action
* New: added version bumping using `officio.phar` if it's present in the repo in `prepare-release` workflow
* Update: improved debug output in `prepare-environment` workflow

## v2.0.3

* Fix: adjusted `prepare-release` CI for the cases when there is no composer involved (e30a667 by George Shestayev)
* Fix: fixed `self-prepare-release` workflow (fcb01ac by George Shestayev)
* Fix: fixed debug output (5845a97 by George Shestayev)
* New: added `db_migration_cmd` input for `qa-checks` in order migration needs to run before unit tests (3796cfd by George Shestayev)
* Update: switched composer usage from composer.phar to the system installed one - would have positive performance impact (0c669c3 by George Shestayev)

## v2.0.4

* Update: improved `prepare-environment` flow to properly exit if there is no environment file (6745f41 by George Shestayev)

## v2.0.5

* Update: improved the way to map environment variable, allowing multiple mappings for one value (4443631 by George Shestayev)

## v2.0.6

* Fix: fixed syntax bug in processing variable mappings in an environment file (33a4125 by George Shestayev)

## v2.0.7

* Fix: restricted possible format for CI environment tokens (e4f84a8 by George Shestayev)
* Fix: fixed debug output in processing CI environment tokens (e4f84a8 by George Shestayev)

## v2.0.8

* Fix: fixed escaping characters in regular expression (e6130f3 by George Shestayev)

## v2.0.9

* Fix: fixed running post_cmd in `deploy` CI (afd2765 by George Shestayev)
* New: added `merge-environment-variables` reusable action which merges two JSON strings together (76c6347 by George Shestayev)
* Update: improved `QA Checks` workflow to allow to pass environment variables to it (76c6347 by George Shestayev)

## v2.1.0

* Fix: fixed order of the DB migration step to run after env file is set up in `QA Checks` workflow (f5c0192 by George Shestayev)
* Fix: fixed bugs found in the latest changes related to env variables processing (778fc56 by George Shestayev)

## v2.1.1

* New: Added ESLint to QA Checks, improved NPM publish process (#1) (33767ee by George Shestayev)

## v2.1.2

* Fix: fixed DB migration call from prepare-release workflow (6eee407 by George Shestayev)
* New: fixed QA checks to install Yarn instead of NPM if .yarnrc file is detected (6eee407 by George Shestayev)

## v2.1.3

* Fix: added proper NPM/Yarn presence check for prepare-release workflow (0eae319 by George Shestayev)

## v2.1.4

* New: introduce setup_cmd in qa-checks workflow (8f60e41 by George Shestayev)
* Update: removing "USE %dbname%;" statement from exported DB dump (#2) (7158305 by Ihor Ziubrovskyi)
* Updated: added git checkout step for deployments so the branch is switched (59f75b2 by George Shestayev)

## v2.1.5

* Fix: fixed typo leading to a critical bug in qa-checks workflow (a475461 by George Shestayev)

## v2.1.6

* New: introduced "locked" flag for PHP environments (#3) (7ce598f by George Shestayev)
* Update: CiJob renamed to CiPhpJob (7ce598f by George Shestayev)
* Update: added "locked" flag to CiPhpJob (7ce598f by George Shestayev)
* Update: improved QA checks to choose between composer install and update depending on the CiPhpJob.locked flag (7ce598f by George Shestayev)
* Update: added debug output into `prepare-ci-matrix` workflow (7ce598f by George Shestayev)

## v2.1.7

* Fix: fixed phpunit call to be independent from execution bit (8b16111 by George Shestayev)

## v2.1.8

* Update: added git pull for the deployment process in order to avoid deployment issues when different branches involved (f5e2f48 by George Shestayev)
* Update: eslint command changed to run through npm to be consistent with phpcs and abstract CI from project path structure (12076fa by George Shestayev)

## v2.1.9

* Update: improved handling git branches/other refs when deploying (a231b26 by George Shestayev)

## v2.1.10

* Update: removed npm and composer caching from release and npm package publication - it's not needed there and might just cause issues (d87c6d2 by George Shestayev)
* Update: improved and fixed caching for Npm/Yarn in qa-checks (47ea9c2 by George Shestayev)

## v2.1.11

* Fix: fixed hashing composer and npm files for cache id (8067e6e by George Shestayev)

## v2.1.12

* New: added mysql setup to qa-checks and prepare-release workflows (88ff6f4 by George Shestayev)
* Update: removing debug output (be9f38c by George Shestayev)
* Update: fixing and debugging caching process (f87f959 by George Shestayev)
* Update: fixing and debugging caching process (584ff05 by George Shestayev)
* Update: removed code for starting mysql server as it's started by an action now (0f43de7 by George Shestayev)

## v2.1.13

* Update: npm and yarn will install dev dependencies in QA checks workflow (f18fd40 by George Shestayev)

## v2.1.14

* Fix: fixed default value for mysql_config input in qa-checks and prepare-release workflows (652437a by George Shestayev)

## v2.1.15

* Update: added more information to the deployment CI output (c6b64f1 by George Shestayev)

## v2.2.0

* Update: node version updated to 20 everywhere (0104568 by George Shestayev)
* Update: action/checkout updated to v4 (0104568 by George Shestayev)
* Update: npm config updated to avoid using --production false flag as it's deprecated (0104568 by George Shestayev)

## v2.2.1

* Update: temporarily removed ESLint from qa-checks (c7e5c48 by George Shestayev)
* Update: actions/cache updated to v4 (00e4530 by George Shestayev)

## v2.2.2

* Update: switching mysql connections to do 127.0.0.1 instead of localhost (5cd54f1 by George Shestayev)

## v2.2.3

* New: added `prep_release_command` step in `prepare-release` workflow (8923555 by George Shestayev)

## v2.3.0

* Update: bumping node version to v20 everywhere (ee66867 by George Shestayev)

## v2.3.1

* Fix: fixed calls for fs.readFileSync to specify encoding (635319f by George Shestayev)
* New: introduced new ci-matrix-from-file action allowing to retrieve matrix from any json file (8d03485 by George Shestayev)
* Update: add debug output to `ci-matrix-from-file` action (e06ab0f by George Shestayev)
* Update: prepare-ci-matrix action renamed to qa-ci-matrix to be more specific (8d03485 by George Shestayev)

## v2.3.2

* Update: improving autodeployment to do git hard resets always instead of sticking to branch which often fails deployments (945d0c8 by George Shestayev)
* Update: improving autodeployments to stop after an error (e8a752d by George Shestayev)
* Update: updating more workflows to node 20 (5f1c406 by George Shestayev)

## v2.3.3

* Update: improved logging for autodeployments (c9b2a8b by George Shestayev)
* Fix: fixed bash syntax for autodeployments (George Shestayev)

## v2.3.4

* Update: composer scripts are skipped now when performing QA checks (cd6e88f by George Shestayev)

## v2.3.5

* Update: moved npm package version update after build command in publish-npm workflow (c2f9bdf by George Shestayev)

## v3.0.0

* BREAKING: added NODE_AUTH_TOKEN secret to deploy pipeline (de521f0 by George Shestayev)
* Update: forcing .npmrc file updates so that it always gets the latest token (de521f0 by George Shestayev)
* Update: improved job names to be more human friendly (de521f0 by George Shestayev)

## v3.0.1

* Fix: fixed npmrc file preparation (cc1598e by George Shestayev)

## v3.0.2

* Fix: fix in get-version pipeline (c043ee6 by George Shestayev)
* New: introducing get-version workflow (#4) (2993c49 by George Shestayev)
* New: added get-version CI reusable action (ba86050 by George Shestayev)
* Update: updating to get-version workflow (3249d01 by George Shestayev)

## v3.0.3

* Update: adding retries to yarn installation on deploy (5860be4 by George Shestayev)
* Update: adding cache clean to npm and yarn on deploy (5860be4 by George Shestayev)

## v3.0.4

* Update: added a workaround for an intermittent issue with yarn authentication for autodeployment (a4cd34b by George Shestayev)

## v3.0.5

* Fix: fixed process of setting default node for nvm (a17cf92 by George Shestayev)

## v3.0.6

* Update: improving yarn intermittent issues on autodeployments (#5) (ff5b7d2 by George Shestayev)
* Update: improving yarn secondary attempt (ff5b7d2 by George Shestayev)
* Update: making yarn install not exit with non-zero code for the first attempt (ff5b7d2 by George Shestayev)
* Update: adding comments to the deployment script (ff5b7d2 by George Shestayev)

## v3.0.7

* Update: improved handling pull requests for autodeployment purposes (#6) (65f4a03 by George Shestayev)

## v3.0.8

* Fix: fixed syntax issue for autodeployment CI (ee5e4f3 by George Shestayev)

## v3.0.9

* Update: added more debug information to the deploy CI (58d8976 by George Shestayev)

## v3.0.10

* Update: temporarily disabling stop_script flag in `deploy` job due to a vendor issue (#7) (85ebea2 by George Shestayev)

## v3.1.0

* BREAKING: input prep_release_command renamed to post_cmd in prepare-release job (79937a9 by George Shestayev)
* BREAKING: default node version switched to 20 in prepare-release job (79937a9 by George Shestayev)
* BREAKING: removed build_command and build_path inputs from prepare-release job as obsolete (64923a8 by George Shestayev)
* New: added node_version and pre_cmd inputs to prepare-release job (79937a9 by George Shestayev)
* Update: fixed type in an input descripion (9cac171 by George Shestayev)
* Update: composer install with --no-scripts flag now in prepare-release job (79937a9 by George Shestayev)

## v3.1.1

* Update: improved Github Release process to shrink bodies too big (ee7d850 by George Shestayev)

## v3.1.2

* BREAKING: mysql-export job - switching to mysqldump instead of mysqlpump (627b6bc0 by George Shestayev)
* Fix: publish-github-release job - added missing shell input (8138675 by George Shestayev)

## v3.1.3

* Fix: mysql-export job - added missing newline escape (f20f612 by George Shestayev)

## v3.1.4

* Update: mysql-export job - improved DEFINER clause removed from the resulting db dumps (2ba8f4e by George Shestayev)

## v3.1.5

* Update: mysql-export job - removing dump completion time to avoid unnecessary commits (5f162c5 by George Shestayev)

## v3.1.6

* New: added env_variables inputs to prepare-release and migrate-db-dump actions to allow to set up environment properly (c9b318e by George Shestayev)
* Update: mysql-export job - removing dump completion time line instead of replacing it with an empty one (e1134c4 by George Shestayev)

## v3.1.7

* Fix: removed wrong condition for merging env variables for mysql-migrate CI job (53149ee by George Shestayev)

## v3.1.8

* Fix: fixed automatic git commits when preparing a release to limit it to the changes (c4b232c by George Shestayev)
* Update: added working-directory to the prepare-environment CI job (dbd848e by George Shestayev)
* Update: improved dump cleanup routine for mysql-export CI job (7d76b27 by George Shestayev)

## v3.1.9

* Fix: fixed check for cleanup_dependencies input in publish-npm ci (4de4968 by George Shestayev)

## v3.1.10

* New: added TSLint to QA checks (97af9e4 by George Shestayev)

## v3.1.11

* Fix: fixed qa-checks workflow syntax issue (c225c89 by George Shestayev)

## v3.2.0

* New: introduced reusable action for spinning application up in Docker (08664be by George Shestayev)
* Update: added set -eux for the deploy job (47f632d by George Shestayev)

## v3.3.0

* Update: improving caching of Composer, NPM and Yarn packages (9287469e by George Shestayev)
* Update: allowing parallel Docker builds (26165829 by George Shestayev)
* Update: adjusted GHA triggers for Docker building job (93545249 by George Shestayev)
* New: added basic autobuilt Docker PHP+Apache images (#8) (00436175 by George Shestayev)

## v3.3.1

* Fix: fixed process of getting npm and yarn cache directories (184d011 by George Shestayev)
* Fix: fixed default npm install command (184d011 by George Shestayev)
* Fix: fixed syntax in install-packages job (afc9001 by George Shestayev)
* Fix: fixed syntax in install-packages job (b7cbc53 by George Shestayev)
* Fix: fixed syntax in install-packages job (bb888fb by George Shestayev)
* Fix: adding missing properties to CI (79778e7 by George Shestayev)
* New: add cache fraction key (62ac74f by George Shestayev)
* Update: removing debug output (23d981b by George Shestayev)
* Update: added debug info (260197b by George Shestayev)
* Update: minor improvements (fbccad0 by George Shestayev)
* Update: adding customizations to install-packages CI job (fe61744 by George Shestayev)
* Update: minor improvements (40e9d14 by George Shestayev)
* Update: allowing to skip Composer or NPM/Yarn installation (6fec74e by George Shestayev)

## v3.3.2

* Fix: added checks cache dirs when doing caching in install-packages (263765f by George Shestayev)
* Fix: fixed a process for determining composer cache directory (263765f by George Shestayev)
* Fix: using proper lock file for caching Yarn dependencies (0040f8e by George Shestayev)
* Fix: fixed process of getting npm and yarn cache directories (e44f93f by George Shestayev)
* Fix: fixed default npm install command (e44f93f by George Shestayev)

## v3.3.3

* Add .dist file support (#9) (6135b05 by Thomas Baier)

## v3.4.0

* Update: added integration with task.sh file when spinning up Docker (3547c2a by George Shestayev)

## v3.4.1

* Introduce working_directory input for publish-npm.yml (#10) (4f0456f by Thomas Baier)

## v3.4.2

* publish workflow changes (#11) (1d670dc by Thomas Baier)

## v3.4.3

* New: added msmtp to docker images to help forwarding mails to mailhog (21a87c8 by George Shestayev)

## v3.5.0

* New: added nano to docker images for simple text editing (a290c04 by George Shestayev)
* Update: removed copy_to_dist and dist_subdirectory inputs from publish-npm job to avoid unnecessary complication (d8603aa by George Shestayev)
* Update: introduced working-directory in install-packages CI (6954a6a2 by George Shestayev)

## v3.5.1

* Update: added support for profile and custom arguments for docker-spin-up action (1aabd2b by George Shestayev)

## v3.5.2

* Fix: fixed using docker_up_arguments input in docker-spin-up job (686eae9 by George Shestayev)

## v3.5.3

* Fix: fixed install-packages job to use inputs properly and use working directory for determination Yarn vs NPM (328a7b3 by George Shestayev)
* Fix: fixed cache key calculation in install-packages job (aee3e7c by George Shestayev)

## v3.5.4

* Update: improved output in install-packages job (d04a28b by George Shestayev)

## v3.5.5

* Fix: fixed wrong parameter pass when installing dependencies from qa checks (b4ffa7a by George Shestayev)

## v3.6.0

* New: introduced docker-deploy CI job (b73c6dd by George Shestayev)
* Update: cleaned up deploy CI job (b73c6dd by George Shestayev)
* Update: improved output for docker-spin-up CI job (b73c6dd by George Shestayev)

## v3.7.0

* New: added working_directory input for docker-spin-up job (c58210d by George Shestayev)

## v3.7.1

* Fix: fixed syntax issues introduced in the previous changes (40c80bd by George Shestayev)

## v3.7.2

* Update: Add working_directory to Docker config (#12) (2dfa123 by Poraich Troy)

## v3.7.3

* Fix: Docker images are built only on tag push (33fed24 by George Shestayev)
* Fix: fixed platforms for building docker images (7af73dc by George Shestayev)
* Update: docker_env_variables made not required in docker-spin-up job (62a89f4 by George Shestayev)
* Update: removing multiplatform build for Docker due to performance issues (0276035 by George Shestayev)
* Update: added QEMU and Docker buildx to support multi-platform build (6456f96 by George Shestayev)
* Update: enable ARM platform for the Docker images (cf9ef82 by George Shestayev)

## v3.7.4

* Update: hostname input made optional for docker-spin-up job (7007c18 by George Shestayev)

## v3.7.5

* Fix: added missing shell property (fe709a8 by George Shestayev)
* Update: automated commits now prefixed with `Ci` (b6a7959 by George Shestayev)
* Update: improved changelog generation (b6a7959 by George Shestayev)
* Update: made env config preparation in docker-spin-up job optional (06feeb4 by George Shestayev)

## v3.8.0

* BREAKING: removed coverage badge generation from qa-checks job (0923011 by George Shestayev)
* Fix: use inputs.ref when generating version instead of GITHUB_REF (#13) (c32d883 by Poraich Troy)
* New: introduced prepare-pull-request CI job (472486e by George Shestayev)
* New: added `sleep` input for docker-spin-up job (34e2e7d by George Shestayev)

## v3.8.1

* Fix: fixed sleep step in docker spin up job (2e35b34 by George Shestayev)
* Update: using docker compose up & down instead of restart on docker deploy (7874601 by George Shestayev)
* Update: using --force-restart as a default argument for docker compose up on docker deploy (7874601 by George Shestayev)

## v3.8.2

* Fix: removing default command for docker spin up action as it's supposed to be calculated (59e6fa7 by George Shestayev)

## v3.9.0

* Update: prepare-release job now updated version in composer.json file (#14) (52b3619 by Poraich Troy)

## v3.9.1

* Fix: remove inputs.working_directory which is not passed into workflow and assume composer.json exists in the current path (#15) (d33f97e by Poraich Troy)

## v3.10.0

* BREAKING: removed prepare-pull-request job (8a64680 by George Shestayev)
* New: added sql_command input for prepare-pr and migrate-db jobs (35f1608 by George Shestayev)
* Update: prepare-release job now runs phpunit and generates coverage badge (8a64680 by George Shestayev)

## v3.11.0

* BREAKING: composer_update, composer_install_cmd and composer_update_cmd inputs are replaced by composer_cmd in install-packages job (f8dd17a by George Shestayev)
* New: added composer_lock input to install-packages job allowing to use non-default lock file when installing packages (f8dd17a by George Shestayev)
* Update: improved qa-checks job to use alternative lock files when on an alternative (non-locked) php version (f8dd17a by George Shestayev)
* Update: setting up PHP in prepare-release only if necessary (f9baba2 by George Shestayev)
* Update: removing SOAP PHP extension from base Docker images (f9baba2 by George Shestayev)

## v3.11.1

* Fix: fixed SQL command execution step not having shell specified in migrate-db-dump job (22e460b by George Shestayev)

## v3.12.0

* BREAKING: CI now cleans up .npmrc and auth.json files after installing dependencies to avoid personal tokens exposure (6b97d50 by George Shestayev)
* BREAKING: use task.sh supports ability to check if migration and cache clearing are necessary during autodeployment (c012097 by George Shestayev)
* New: added task.sh file stub (712bfca by George Shestayev)
* New: added Docker images for php8.3 and php8.4 (9f535aab by George Shestayev)
* Update: added mapping for XDEBUG_DEMO env variable (9f535aab by George Shestayev)
* Update: removing msmtp from Docker images (712bfca by George Shestayev)

## v3.13.0

* Update: added cron to the docker images (6c8b3cc by George Shestayev)
* Update: cache in install-packages now take composer.json and package.json files into key generation to accommodate libraries (6c8b3cc by George Shestayev)

## v3.14.0

* Fix: fixed the issue with composer cache dir in install-packages CI (b7d52be by George Shestayev)
* Update: improved the process of determining cache key for install-packages CI (b7d52be by George Shestayev)

## v3.14.2

* Fix: fixed missing working directory property in install-package CI job (b62e501 by George Shestayev)

## v3.15.0

* New: added supercronic to all docker images (934ab66 by George Shestayev)
* Update: rework Docker image structure to improve caching and speed up the building time
* Update: added `ll` alias for `ls -al` command

## v3.15.1

* Fix: fixed docker image build settings (89cac1b by George Shestayev)

## v3.15.2

* Fix: fixed docker image builds (63fc359 by George Shestayev)

## v3.15.3

* Fix: fixed docker image builds (4d7cef9 by George Shestayev)

## v3.15.4

* Fix: fixed docker image builds (17a3a35 by George Shestayev)

## v3.16.0

* New: introduce mode for docker deployments, so we can either rebuild or pull or do nothing (210ff61 by George Shestayev)
* New: added task.sh pull command (a2363ebe by George Shestayev)
* Update: minor improvements to task.sh default code (210ff61 by George Shestayev)

## v3.16.1

* Fix: fixed docker entrypoint to run crontab AND apache foreground, also check for crontab to be present (6dd5fb5 by George Shestayev)

## v3.16.2

* All the thanges in this version are insignificant and are
* probably limited to code quality or infrastructure changes.*

## v3.16.3

* Fix: fixing base image versions to avoid Debian Trixie as it causes issues with PHP imagick and imap extensions (0b60773 by George Shestayev)

## v3.17.0

* All the changes in this version are insignificant and are
* probably limited to code quality or infrastructure.*

## v3.18.0

* Update: improved get-version CI job to support tags (8869198 by George Shestayev)

## v3.19.0

* Update: added remove_yarn_lock_hack input to install-packages job (bb891f6 by George Shestayev)

## v3.19.1

* Fix: fixed issue with missing shell in the new step in the install-packages job (1c1d678e by George Shestayev)

## v4.0.0

* New: added PHP-FPM and Apache Docker containers (9a149cc by George Shestayev)
* Update: allowed 4-digit version in get-version CI job (9a149cc by George Shestayev)

## v4.0.1

* Fix: removing setting environment variable for Apache for FPM images (9b5b83b by George Shestayev)

## v4.1.0

* Update: introduced an ability to map PHP FPM container's application URL to Apache container (23cb72e by George Shestayev)

## v5.0.0

* BREAKING: hardcoded environment templating is replaced with Jinja2 (b45d888 by George Shestayev)
* BREAKING: removed environment token mapping (b45d888 by George Shestayev)
* New: introduced environment token fallbacks (b45d888 by George Shestayev)

## v5.0.1

* Fix: fixed working directory usage in prepare-environment action (6e13599 by George Shestayev)

## v5.0.2

* Fix: fixed working directory in Jinja2 step in prepare-environment action (d7645720 by George Shestayev)

## v5.0.3

* Fix: fixed path to variables json file when processing a config (7fc4526 by George Shestayev)

## v5.0.4

* Fix: exiting gracefully if no env_file_stub or env_file provide and no _ci_environment file found in prepare-environment job (13e2495 by George Shestayev)

## v5.0.5

* Fix: adding a check for __variables.json file to exist before deleting it (7d86cd0 by George Shestayev)

## v5.0.6

* Fix: adding a check for _ci_environment.json file to exist before reading token fallbacks from it (c27ae20 by George Shestayev)

## v5.0.7

* Fix: skipping Jinja2 processing if there is no env_file_stub or env_file (b5d67e2 by George Shestayev)

## v6.0.0

* BREAKING: prepare-environment action renamed to prepare-config (985f7ae by George Shestayev)
* BREAKING: docker_env_variables in docker-spin-up job renamed to env_variables (985f7ae by George Shestayev)
* New: introduced new prepare-environment action that can process multiple configs at once (985f7ae by George Shestayev)
* New: docker-deploy CI job will checkout the repo, process environment configs and upload them as part of deployment process (985f7ae by George Shestayev)
* New: introduced runner_pre_cmd input in docker-deploy CI job (985f7ae by George Shestayev)
* New: adding ability to run init script when a repo is freshly initialized (985f7ae by George Shestayev)
* Update: updated workflows to use new prepare-environment workflow (985f7ae by George Shestayev)
* Update: default PHP switched to 8.2 (985f7ae by George Shestayev)

## v6.0.1

* Fix: syntax fix in prepare-environment job (528dda2 by George Shestayev)

## v6.0.2

* Fix: fixed loop issue in prepare-environment job (232b1f0 by George Shestayev)

## v6.0.3

* Fix: fixed missing import for CIConfigInfo (364419b by George Shestayev)
* Fix: fixing syntax issue in CiConfigInfo (364419b by George Shestayev)
* Fix: fixed loop using subshell in prepare-environment job (364419b by George Shestayev)

## v6.0.4

* Fix: added working directory to all steps in prepare-environment job (4134e13 by George Shestayev)

## v6.0.5

* Update: skipping configs processing in case list of configs is missing or empty in CI environment (4477328 by George Shestayev)

## v6.0.6

* Update: making _ci_environment.json file optional in prepare-environment action (cd4c86a by George Shestayev)

## v6.0.7

* Update: making _ci_environment.json file optional in prepare-environment action (2c6247f by George Shestayev)

## v6.0.8

* Fix: regression fix in processing CI token fallbacks (de9576d by George Shestayev)

## v6.0.9

* Fix: fixed jinja2 call (3bd519c by George Shestayev)
* Fix: fixed logic for processing variables even if there is no _ci_environment.json file (faa5779 by George Shestayev)

## v6.0.10

* Update: improved robustness in the code for updating a branch during autodeployment (3613e61 by George Shestayev)

## v6.0.11

* Update: improved robustness in the code for updating a branch during autodeployment (b3a0223 by George Shestayev)

## v6.0.12

* Update: improved robustness in the code for updating the code from git during autodeployment (4769721 by George Shestayev)

## v6.0.13

* Update: improved robustness in the code for updating the code from git during autodeployment (055daa8 by George Shestayev)

## v6.0.14

* Update: improved robustness in the code for updating the code from git during autodeployment (6f318b7 by George Shestayev)
* Update: improved robustness in the code for updating the code from git during autodeployment (d08049f by George Shestayev)

## v6.1.0

* BREAKING: mode input removed from docker-deploy job (27e9e13 by George Shestayev)
* Fix: fixed cloning code in the deployment job that makes git stuck with a wrong ref (27e9e13 by George Shestayev)
* Update: --remove-orphans and --build arguments added to default docker deploy ones (58fdd57 by George Shestayev)
* Update: running CI init script if defined in docker-spin-up job (24e0027e by George Shestayev)

## v6.2.0

* Update: in docker-spin-up job variables are dumped into a file that is exposed to INIT_SCRIPT via VARIABLES_FILE env var (8591f0f by George Shestayev)
* BREAKING: removed runner_pre_cmd from docker-deploy CI job (28f9504d by George Shestayev)
* Update: using INIT script with properly exposed env variables for docker-deploy job (28f9504d by George Shestayev)

## v6.2.1

* Fix: fixed code responsible for writing env variables into a temporary exposed file (a143675 by George Shestayev)

## v6.2.2

* Fix: fixed code responsible for writing env variables into a temporary exposed file (59f2e83 by George Shestayev)

## v6.2.3

* Fix: using env variables from secrets instead of input in docker-deploy job (3d4f268 by George Shestayev)

## v6.2.4

* Fix: syntax fix in docker-deploy job (b60b79a by George Shestayev)

## v6.2.5

* Update: uploading _ci_environment.json file in docker-deploy job to cover cases when it's a freshly introduced one (3b93562 by George Shestayev)

## v6.2.6

* Fix: added missing working_directory in docker-spin-up job (d9d0f6c by George Shestayev)
* Update: cleaning cache before migrations in docker-deploy job to avoid old cached config (07bd117 by George Shestayev)

## v6.2.7

* Fix: added missing working_directory in prepare-environment job (657ba95 by George Shestayev)

## v6.3.0

* Update: node version downgraded to 18 for PHP5.6 based images (7561c7b by George Shestayev)

## v6.3.1

* Update: node version downgraded to 16 for PHP5.6 based images (a7f797f by George Shestayev)

## v6.3.2

* Update: adding additional output on CI (d0e9a4e by George Shestayev)

## v6.3.3

* Fix: adding missing working directory to yarn-related functionality in install-packages job (5af40ad by George Shestayev)

## v6.4.0

* Update: removing remove_yarn_lock_hack input from install-packages job (6e9de80 by George Shestayev)
* Update: updated yarn install command to retry if it fails with 401 Unauthorized (6e9de80 by George Shestayev)

## v6.4.1

* Update: updated yarn install command to retry if it fails with 401 Unauthorized during docker deployments (e9e9124 by George Shestayev)

## v6.4.2

* Fix: fixed yarn install retry in docker-deploy job (bef3654 by George Shestayev)

## v6.4.3

* Fix: fixing code retrying yarn install in case of authorization issues with github (414a6a3 by George Shestayev)

## v6.5.0

* Update: add configurable working directory for composer and npm commands (#19) (c9e1939 by Jeremy Tsang)

## v6.6.0

* Fix: removing --no-dev for composer install command for deployments - it should be dictated by COMPOSER_NO_DEV env variable instead (983ac7a by George Shestayev)

## v6.7.0

* Update: adding unzip utility to php-* docker images (1154a9e by George Shestayev)
* Update: prepare-release will prepare environment in case DB migration is requested, not just for PHPUnit (1154a9e by George Shestayev)

## v6.7.1

* Fix: fixed working directory for checking for yarn lock file in docker-deploy CI job (eac8a21 by George Shestayev)
* Update: improving yarn install retries in docker-deploy and install-packages jobs (eac8a21 by George Shestayev)

## v6.7.3

* Fix: fixing exit code handling in docker-deploy job (d308ddb by George Shestayev)
* Update: improving output when handling yarn install retries (d308ddb by George Shestayev)

## v6.7.4

* Fix: skipping init script in case _ci_environment.json doesn't exist in docker-deploy job (fcb86ac by George Shestayev)

## v6.7.5

* Fix: skipping init script in case _ci_environment.json doesn't exist in docker-spin-up job (5b4d949 by George Shestayev)

## v6.8.0

* Update: let phpunit pick up it's configuration by default in qa-checks job (972a726 by George Shestayev)

## v6.9.0

* Fix: fixed node and nvm paths in the base php/php-fpm images (24df75c by George Shestayev)

## v6.10.0

* Fix: fixed missing shell property for the new CI action (a51f276 by George Shestayev)
* New: introducing docker-prepare-release CI job (32c1295 by George Shestayev)
* New: added docker-qa-checks composite action (5345ca8 by George Shestayev)
* Update: polishing docker-prepare-release action (947087d by George Shestayev)

## v6.10.1

* Fix: fixed bool comparisons in docker-prepare-release CI action (b771530 by George Shestayev)

## v7.0.0

* Update: switching v6 to v7 branch and adjusting the automations (ef206a9 by George Shestayev)
* Update: updating all actions and Node usage to use Node 24 (ecc4c48 by George Shestayev)

## v7.0.1

* Fix: fixed syntax error in docker-prepare-release CI job (b7ec90d by George Shestayev)

## v7.1.0

* Update: adding Jinja2 and Postman CLI to PHP dev images (2d79bf2 by George Shestayev)

## v8.0.0

* New: added logrotate to PHP and PHP-FPM images (4b9b16f by George Shestayev)
* New: added environment.js CI helper script to PHP and PHP-FPM images (4b9b16f by George Shestayev)
* New: installed nunjucks in all PHP and PHP-FPM images for config processing (4b9b16f by George Shestayev)
* Update: switched config processing from Jinja2 (Python infra) to Nunjucks (Nodejs infra) (4b9b16f by George Shestayev)
* Update: add proper waiting for mysql via task.sh ping-mysql command (4b9b16f by George Shestayev)
* Update: switching config processing from jinja2 to nunjucks (646c5de by George Shestayev)
* Update: updating actions to the latest version to move to node24 completely (cf9770b by George Shestayev)
* Update: updating GH release action to the latest version (34da969 by George Shestayev)

## v8.0.1

* Fix: removed tmp-switched branch for prepare-environment CI job (50ab1ed by George Shestayev)

## v8.1.0

* New: improved JS part to have full codebase to process all configs specified in the environment file while processing fallbacks (required nunjucks installed) (3cd3ecc by George Shestayev)
* Update: significantly simplified set of docker images to reuse the code much better (3cd3ecc by George Shestayev)
* Update: improved prepare-environment CI job to re-use the newly added JS code (3cd3ecc by George Shestayev)
* Update: docker images now have config processing codebase baked in (3cd3ecc by George Shestayev)

## v8.1.1

* Fix: fixed docker image selection process (9832522 by George Shestayev)
* Fix: fixed usage of ARG in ENV in docker build process (9832522 by George Shestayev)

## v8.1.2

* Fix: fixing building docker images (c45b5c8 by George Shestayev)

## v8.1.3

* Fix: fixing building docker images (41a745e by George Shestayev)

## v8.1.4

* Update: eased up requirements on config.js (0201248 by George Shestayev)

## v8.1.5

* Update: improved nunjucks handling (ac14e05 by George Shestayev)

## v8.1.6

* Fix: fixed NODE_PATH env var to include global packages in Docker images (5d1fd74 by George Shestayev)

## v8.1.7

* Fix: fixed nunjucks installation to be local instead of global (069618d by George Shestayev)

## v8.2.0

* Fix: fixed package.json for baking into Docker images (a712972 by George Shestayev)
* New: introduced PHP FPM + Apache combined image (a712972 by George Shestayev)
* Update: removed DEMO images as rendered useless (a712972 by George Shestayev)

## v8.2.1

* Fix: fixed entrypoint path for the php-apachemod image (bb35ac3 by George Shestayev)
* Update: removed Postman CLI from Docker DEV images as it's only needed for Officio - to be added there (bb35ac3 by George Shestayev)

## v8.2.2

* Fix: minor fixes related to Docker images (dc43f56 by George Shestayev)

## v8.2.3

* Fix: fixed entrypoint path for php fpm images (f076f83 by George Shestayev)

## v8.2.4

* Fix: removed vhost from apachefpm image - should be done down the line instead (bf66ca4 by George Shestayev)

## v8.2.5

* Fix: fixed proxy fcgi module in apache+fpm image (8eadd71 by George Shestayev)

## v8.2.6

* Fix: fixed proxy fcgi module in apache+fpm image (1028dd9 by George Shestayev)

## v8.2.7

* Update: using debian stretch for php5.6 images (ee9126b by George Shestayev)
* Update: using debian trixie for php8* images (ee9126b by George Shestayev)
* Update: using node24 for php8* images (ee9126b by George Shestayev)

## v8.2.8

* Fix: fixing repoes for old debian for php5.6 (7910a91 by George Shestayev)

## v8.2.9

* Fix: skipping build for PHP5.6 for apache-fpm image (89d0ae0 by George Shestayev)

## v8.2.10

* Fix: skipping build for PHP5.6 for apache-fpm image (45b18d2 by George Shestayev)

## v8.2.11

* Update: improved config fallback processing - references are delayed to avoid issues with variable order (1c90b30 by George Shestayev)

## v8.2.13

* Fix: fixed setup-node action to turn off caching (daea2c2 by George Shestayev)

## v8.2.14

* Fix: added missing mod rewrite for apache in apachefpm image (785337a by George Shestayev)

## v8.3.0

* New: added ability to rescan satis repo after publishing a package (733bd79 by George Shestayev)
* Deprecated: publish-github-release action is deprecated in favor of publish-release action (733bd79 by George Shestayev)

## v8.3.1

* Fix: added missing shell to the satis rescan step (5573ffa by George Shestayev)

## v8.4.0

* BREAKING: qa-checks job will run npm lint command now in npm/yarn based projects (492722c by George Shestayev)
* Deprecated: `access_token` input is removed from install-packages CI job. Use composer_access_token and npm_access_token instead (492722c by George Shestayev)

## v8.4.1

* BREAKING: switching composer authentication to satis completely instead of github (b13d6c9 by George Shestayev)

## v8.4.2

* BREAKING: splitting composer and npm access tokens in prepare-release and qa-checks workflows (bdab335 by George Shestayev)

## v8.5.0

* BREAKING: changes related to release preparation job inputs - handling changelogs (4129258 by George Shestayev)
* Update: changelog now accepts tags to generate various changelogs (4129258 by George Shestayev)
* Update: tags are now removed from the changelog records (4129258 by George Shestayev)

## v8.5.1

* Update: author and commit has information is removed from tag changelogs (e3c27bdf by George Shestayev)

## v8.5.2

* Fix: fixing a newly introduce bug in changelog generation (99d1cf03 by George Shestayev)

## v8.5.3

* Fix: fixed recently introduced issues related to changelog generation (4ed2b3e by George Shestayev)

## v8.6.0

* New: introduced pre_cmd input for both deploy and docker-deploy CI jobs (1bf2f14 by George Shestayev)

## v8.7.0

* New: introduced timeout input for deployment jobs (aa6875a by George Shestayev)

## v8.8.0

* New: introduced db_name input in docker-prepare-release CI job (b733760 by George Shestayev)

## v8.9.0

* Update: optimized stale branch cleaning on docker-deploy job (3983070 by George Shestayev)
* Update: improved DB dump cleanup work (d23f7a4 by George Shestayev)

## v9.0.0

* BREAKING: process-config action is completely reworked to process a single config file (3ec63d8 by George Shestayev)
* BREAKING: process-environment should be used for processing multiple config files and use _ci_environment.json file for guidelines (3ec63d8 by George Shestayev)

## v9.1.0

* New: added ai-plan action (4a982b6 by George Shestayev)

## v9.1.1

* New: added ai-plan reusable workflow (e397b8c by George Shestayev)

## v9.1.2

* Update: reworked AI planner harness - no need for json plan, reusing anthropic SDK instead, added ability to adjust the plan (4c7b0b1 by George Shestayev)

## v9.1.3

* Fix: added missing code to post a github comment with the generated plan (e861f29 by George Shestayev)
* Update: turned on full output for the anthropic by default (e861f29 by George Shestayev)

## v9.1.4

* Update: better error handling for the AI planner, added cost and usage cost output (cc69ec2 by George Shestayev)

## v9.1.5

* Fix: fixed AI planner to get github issue information properly (21494bf by George Shestayev)

## v9.1.6

* Fix: fixed syntax of gh command to retrieve all the issue comments for the AI planner (8ad4f4a by George Shestayev)

## v9.1.7

* Update: improved timeouts, agent's format and overall quality improvement of AI planner (aa7ae66 by George Shestayev)

## v9.2.0

* New: introduced AI Implement workflow (ba15a3e by George Shestayev)

## v9.2.1

* New: introduced running NPM tests if present (fba94d1 by George Shestayev)
* Update: checking for NPM linter command and running it only if present (fba94d1 by George Shestayev)

## v9.2.2

* Fix: fixed check for NPM and Yarn in QA checks (7e201d4 by George Shestayev)

## v9.2.3

* Deprecated: qa-checks workflow is deprecated (c8fd4a9 by George Shestayev)
* Fix: fixed running test and lint npm commands (13c73a8 by George Shestayev)
* New: qa-checks is split into npm-qa-checks and php-qa-checks (c8fd4a9 by George Shestayev)
* New: added self-ai-plan and self-ai-implement workflows (32a1ec0 by George Shestayev)
* Update: ai-implement now takes feedback through PR review, not issue comments (f202ec7 by George Shestayev)
* Update: removed AI assisted workflows form this repo as it's a public repo (5e0158de by George Shestayev)

## v9.3.0

* New: introduced AI review agent (3eedf24 by George Shestayev)

## v9.3.1


## v9.3.2


## v9.4.0

* Update: introduced an ability to pass reports from various workflows into AI coding agent as feedback (6cd2fa2 by George Shestayev)
* Update: updated qa-checks and related workflows to pass reports to AI coding agent (6cd2fa2 by George Shestayev)

## v9.4.1

* Fix: fixed an ability for check workflows to trigger AI coding agent to re-do it's work (51513fa by George Shestayev)

## v9.5.0

* Fix: fixed uploading AI reports by QA checks (b41f535 by George Shestayev)
* New: updating php-related QA checks to attempt fixing code style and committing instead of bothering developers (f08d5de by George Shestayev)
* Update: AI coding agent will request a review from the initiator (3971eca by George Shestayev)

## v10.0.0

* BREAKING: switching multitude of workflows to use GITHUB_TOKEN to avoid complexity of passing token as an input (c548a39 by George Shestayev)

## v10.0.1

* BREAKING: removed qa-checks CI job - use php-qa-checks.yml and/or npm-qa-checks.yml instead (d80edd8 by George Shestayev)
* BREAKING: removed public-github-release job - use github-release instead (d80edd8 by George Shestayev)
* BREAKING: removed access_token input from install-packages action - use npm_access_token and composer_access_token instead (d80edd8 by George Shestayev)
* BREAKING: publish-npm and github-release workflows need to specify permissions now (d80edd8 by George Shestayev)

## v10.1.0

* Fix: fixed cs-fix action to handle error codes properly (f838dfe by George Shestayev)
* Update: added an ability to use a non-default base for AI coding agent (f838dfe by George Shestayev)

## v10.1.1

* Update: made possible to specify a different base at the point of invoking AI planning agent (015b490 by George Shestayev)

## v10.1.2

* Update: added an ability to use AUTOFIX_ACCESS_TOKEN for QA checks to allow self-heal without human intervention (3d54d98 by George Shestayev)

## v10.2.0

* Update: improved logging for ai coding status (1e1c4c8 by George Shestayev)
* Update: added an ability to have partial token references (d6f8236 by George Shestayev)
* Update: added an ability to use token references for actual token substituion and not just for the fallbacks (d6f8236 by George Shestayev)
* Update: improved ai-plan to avoid forgetting previously specified base branch when providing feedback without specifying the base again (d6f8236 by George Shestayev)

## v10.2.1

* Fix: fixed checks for AI implement workflow triggers to avoid misfires (1db351b by George Shestayev)

## v10.3.0

* New: running init command when spinning up docker if it's supported (2746be9 by George Shestayev)
* New: running init command when deploying a docker up if it's supported (2746be9 by George Shestayev)

## v10.3.1

* Update: removing init command from docker-spin-up as dependencies are not installed yet (e988d91 by George Shestayev)

## v10.4.0

* Update: improved handling of agent overrun - keeping the result even if it went too many turns (7072100 by George Shestayev)
* Update: default amount of turns increased to 50 (7072100 by George Shestayev)

## v10.5.0

* Update: deployment workflows made more robust to check for failures better (2a77d5e by George Shestayev)
* Update: improved ai-implement workflow to handle base changes (2a77d5e by George Shestayev)

## v10.6.0

* Update: introduced better structure to the AI plan - using proper indexes, that can be referred to in feedback (edf0084 by George Shestayev)
* Update: introduced an attempt for an AI agent to generate acceptance criteria for QA (edf0084 by George Shestayev)
* Update: introduced an ability to revise the plan and re-do the AI implementation using it (e11446f by George Shestayev)

## v10.7.0


## v10.8.0

* Update: AI coding agent now installs composer dependencies and attempts to run phpcs and psalm on it's work (e0d8e4c by George Shestayev)

## v10.9.0

* Update: AI coding agent will can now spin docker suite up (f683875 by George Shestayev)

## v10.10.0

* Fix: fixed an ability for AI plan to revise the plan (7decf8d by George Shestayev)
* Update: added QA message prefix support (8bf1391 by George Shestayev)
* Update: coding agent now can run phpcs, psalm and unit tests (d008252 by George Shestayev)

## v10.11.0

* Update: QA criteria are now copied into a PR (4a9a9a3 by George Shestayev)

## v10.11.1

* Fix: fixed an ability to revise a plan and re-trigger coding agent (7a8f872 by George Shestayev)

## v11.0.0

* Update: AI Planning agent will now install dependencies to do better planning (8291e02 by George Shestayev)
* Update: AI coding agent will now install NPM dependencies as they might be important during the implementation (8291e02 by George Shestayev)
* Update: switching AI Implement and AI review to use Github App tokens (84487ab by George Shestayev)
* Update: introduced integration with Anthropic identity federation for AI workflows (8024dc46 by George Shestayev)

## v11.1.0

* Update: introduced an ability to use ai-review on non au-made PRs (3f7e625 by George Shestayev)

## v11.1.1

* Fix: added necessary docker infrastructure prep for when spinnin up docker sandbox for AI coding agent (6c76166 by George Shestayev)

## v11.1.2

* Fix: fixed default allowed bots for ai-implement round (afeec0d by George Shestayev)

## v11.1.3

* Update: AI coding agent will be prevented from updating workflows, but can be altered through an input + permission change (9d81edd by George Shestayev)

## v11.1.4

* Update: fixed a process of deploying a sandbox for a coding agent to install dependencies properly (e8e82f5 by George Shestayev)

## v11.1.5

* Update: AI review agent will now respect things that have been settled before (3976e96 by George Shestayev)

## v11.1.6

* Fix: fixed usage of @actions/core in js that becomes part of the docker files (8472738 by George Shestayev)

## v11.1.7

* Update: improved php-related qa-checks to save time on green runs at the expense of extra time on red ones (eca9cb1 by George Shestayev)
* Update: introduced proper versioning in CI framework (570c8ca6 by George Shestayev)

## v11.2.1

* Update: improving prompt for coding and plannint agents - they should not try to use subagents (729b6e8 by George Shestayev)

## v11.3.0

* Fix: preventing AI coding agent to kick in even if QA checks are green and AI review hasn't requested any changes (cc9d210 by George Shestayev)

## v1.14.0

* Update: adding labels when AI work is in progress (9a413e4 by George Shestayev)
* Update: review now one comment instead of two (9a413e4 by George Shestayev)
* Update: introduced improvements to adopt Opus 5 and reduce costs without sacrificing the output quality (9a413e4 by George Shestayev)

## v1.14.1

* Fix: fixed AI review agent not being told it doesn't have bash, but also granting it some git read commands (d194043 by George Shestayev)

## v1.15.0

* Fix: fixed AI agent thinking it has persistent memory (e91120e by George Shestayev)
* Update: adjusted AI efforts to save costs (87b424c by George Shestayev)
* Update: human commit would stop AI loop now (e91120e by George Shestayev)

## v1.15.1

* Fix: fixed yarn re-attempt to install packages in docker-deploy action (1d669bf by George Shestayev)
* Update: adjusted default max turned for AI (483adfb by George Shestayev)

## v1.16.0

* New: introduced setup-app reusable action, that is docker-spin-up + install-packages + migrate + clear cache (db68462 by George Shestayev)
* Update: docker spin-up now created shared resources itself (db68462 by George Shestayev)

## v1.16.1

* Fix: fixing docker username fallback to vars (e314230 by George Shestayev)

## v1.17.0

* New: added an ability to do mysql-export with schema only (4828c79 by George Shestayev)
* Update: uploading artifacts with agent context for a future review and optimization (69cae8b by George Shestayev)

## v11.18.1

* Deprecated: UNIQUES_GITHUB_ACCESS_TOKEN is deprecated in favour of new GITHUB_ACCESS_TOKEN (44c4ceb by George Shestayev)

## v11.18.2

* Fix: fixed missing username for docker login in docker-deploy workflow (b691736 by George Shestayev)

## v11.18.3

* Update: improved way to run unit tests with html coverage report in docker-prepare-release workflow (b44b0ab by George Shestayev)

## v11.18.4

* Fix: fixed phpunit coverage report directory in docker-prepare-release workflow (0947360 by George Shestayev)

## v11.18.5

* New: introduced an ability to define artifact suffix for qa-checks to avoid possible collisions (9887bef by George Shestayev)

## v11.19.0

* New: introduce AI cost observability (1d13b73 by George Shestayev)

## v11.20.0

* Fix: fixed satis authentication in deployment jobs (88450a7 by George Shestayev)
* Update: prevent checks from uploading success reports (88450a7 by George Shestayev)
* Update: tightened deployment jobs to install yarn consistently with install-packages (which is also reliably) (88450a7 by George Shestayev)
* Update: improved AI agents on producing workflow file patches to match our code style (0a7fc4b by George Shestayev)

## v11.20.1

* Fix: fixed AI agents wrapping github comment bodies in a code fence (f8d60f8 by George Shestayev)
* Update: removed /etc/hosts mapping for php-fpm containers - use network alias instead in compose.yaml file(s) (6dd76a6 by George Shestayev)

## v11.20.2

* Fix: fixed AI PR showing plan cost instead of implementation cost (842d4e9 by George Shestayev)

## v11.20.3

* Update: introduced an ability to ai-plan and ai-implement agents to deal with repos where npm should not be installed in root (7b0cf57 by George Shestayev)

## v11.20.4

* Fix: removed --prefer-offline flag from npm publication as it can cause issues when using stale cache (0780d61 by George Shestayev)

## v11.20.5

* Update: AI harness upgraded to Opus 5.5 (2303500 by George Shestayev)

## v11.20.6

* Fix: AI workflows default back to claude-opus-5, as claude-code-action does not support claude-opus-5-5 yet (65be42b by George Shestayev)

## v11.20.7

* Fix: fixed executables' permissions (13257f9 by George Shestayev)
* Fix: fixed self-ai-cost-report workflow schedule (290384d by George Shestayev)
* Update: switching to Opus 5.5 again (849e9c7 by George Shestayev)
* Update: switched some secrets to variables in self-ai-cost-report workflow (849e9c7 by George Shestayev)

## v11.20.8

* Update: improved docker-deploy workflow to upload configs between code sync and application restart (needed for Angular apps) (74b19e9 by George Shestayev)

## v11.20.9

* Update: generating coverage report in a format that can be rendered in github (c4a0f95 by George Shestayev)

## v11.20.10

* Update: improving plan structure and format (588b2ef by George Shestayev)

## v11.20.11

* Fix: enforcing AI plan to be posted properly (47e97f6 by George Shestayev)

## v11.20.12

* Fix: fixed recording PR starting commit that leads to failing checks not re-triggering AI agent (7a7c66e by George Shestayev)

## v11.20.13

* Fix: restored clover.xml coverage report generation to ensure coverage badge can be created (df2feb1 by George Shestayev)

## v11.21.0

* Depr: AI Implement's `review_check_patterns` does nothing and will be removed in v12 (6878b16 by George Shestayev)
* Fix: AI Plan writes QA criteria only for changes users are meant to see (f96bdf8 by George Shestayev)
* Fix: AI Implement's automatic rounds wait for the AI review before they run (6878b16 by George Shestayev)
* Fix: AI agents get the list of shared workflows again (6878b16 by George Shestayev)
* Fix: AI Review no longer says the loop stopped on rounds people started (6878b16 by George Shestayev)
* Fix: AI failure comments say why the run stopped and how to retry (6878b16 by George Shestayev)
* Fix: the AI caller examples use the organisation's variable and secret names (6878b16 by George Shestayev)
* Fix: Prepare Release sets the composer.json version in the repository root (6878b16 by George Shestayev)
* New: `ai-render-plan` checks a plan written as JSON and lays it out (f96bdf8 by George Shestayev)
* New: `ai-render-report` lays out the implementing agent's report and keeps its status on the pull request (f0c54e4 by George Shestayev)
* New: `ai-style-guide` holds the writing rules the AI agents follow (8ce7f94 by George Shestayev)
* New: the AI workflows react 👀 to a command they pick up, then 🚀 or 😕 when they finish (0102510 by George Shestayev)
* New: a misplaced AI command gets a one-line hint on how to run it (0102510 by George Shestayev)
* New: AI comments link to their run and to what the agent was given (0102510 by George Shestayev)
* New: a round comment warns when the branch conflicts with its base (0102510 by George Shestayev)
* Update: AI pull request descriptions put reviewer notes and QA first and fold the rest, and AI reviews keep findings inline (15ae7d5 by George Shestayev)
* Update: AI Plan writes the plan as JSON, with ids that stay the same across revisions (f96bdf8 by George Shestayev)
* Update: AI Implement writes a structured report for the pull request description and round comments (f0c54e4 by George Shestayev)
* Update: AI Review rates each finding blocking, should fix or nit, and only blocking requests changes (8ce7f94 by George Shestayev)
* Update: a round started by a failing check names the workflow that started it (0102510 by George Shestayev)
* Update: the AI caller examples name their runs with `run-name:` (0102510 by George Shestayev)
* Update: AI Implement acts on failing checks even when the AI review approves (6878b16 by George Shestayev)
* Update: improved default coverage report path (db3b959 by George Shestayev)

## v11.21.1

* Update: AI plans show only what a person needs, with the full plan folded underneath as JSON (#30) (44d8368 by George Shestayev)

## v11.21.2

* Fix: AI Plan only asks what it can settle from the repository and the issue, and synced stays false after emptying criteria (d158d11 by George Shestayev)
* Update: AI pull request descriptions open with links and a summary, and end with What's next (3f4f994 by George Shestayev)
* Update: AI Review lists findings by severity with a colour-coded count, linked to its inline comments (3f4f994 by George Shestayev)
* Update: AI plans ask only what they cannot settle, use one heading style and leave out empty QA (f1567b8 by George Shestayev)

## v11.21.3

* Fix: QA criteria starting with "None" are kept, and comments say what the code does (eb5d083 by George Shestayev)

## v11.21.4

* Update: AI plans show every risk, a line of scope under each step, and a plainer summary (5a383ec by George Shestayev)

## v11.21.5

* Fix: AI pull requests close their issue when merged (5a88985 by George Shestayev)

## v11.22.0

* Fix: the AI cost report shows unfinished runs as false, not blank (f84138f by George Shestayev)
* New: AI output is checked for banned phrases and unknown plan ids, and the cost line records what was posted (d3067d4 by George Shestayev)
* Update: AI footers are one line separated by · (3f8a22d by George Shestayev)
* Update: AI plans use ### headings (336490f by George Shestayev)
* Update: AI pull requests show round updates under the links, use ### headings and carry the run footer (708cfdf by George Shestayev)
* Update: AI plans judge how much QA a change needs from what a user could see break (fd7850b by George Shestayev)
* Update: AI prompts are about half as long, instructions only (ea585fc by George Shestayev)
* Update: AI plans add regression QA for refactors of code users run (512de93 by George Shestayev)

## v11.22.1

* Update: making ai-implement to post comments using the app token instead of github (dd25a7b by George Shestayev)
* Update: improved AI footers visual (3345d8a by George Shestayev)

## v11.23.0

* New: introduced ai-harness-hint workflow to analyze PRs and mark good candidates for AI harness (56937b8 by George Shestayev)

## v11.24.0

* New: ai-retro workflow explaining why a merged AI pull request took many rounds (f472e97 by George Shestayev)
* Update: ai-harness-hint tags the author and limits its length (0982793 by George Shestayev)

## v11.25.0

* Update: adding arm64 support to the Docker images (#34) (c6ef346 by George Shestayev)
* Update: docker images are switched to use supervisord to run multiple things and keep them alive (2398bb2 by George Shestayev)

## v11.25.1


## v11.25.2

* Fix: fixing building docker images (f913378 by George Shestayev)

## v11.25.3

* Fix: fixing building docker images (7a08679 by George Shestayev)

## v11.26.0

* Update: switching to satis bearer authentication token (284d373 by George Shestayev)
* Update: aligning docker-prepare-release and prepare-release CI jobs to generate the same coverage report (dea6fab by George Shestayev)

## v11.26.1

* Fix: AI adoption workflow fixes (b3e28be by George Shestayev)

## v11.27.0

* Fix: AI Implement waits for the review it asked for, not the label (0e0ac92 by George Shestayev)
* New: AI Affected Modules workflow lists the modules a pull request affects (b72c976 by George Shestayev)
* New: introduced a workflow to analyze and advice on adding more test coverage in PRs (fa4fa12 by George Shestayev)
* Update: ai-harness-hint runs once a pull request is merged, and shares one caller with ai-retro (3934ea4 by George Shestayev)

## v11.28.0

* Update: AI Affected Modules explains its decision in the log and summary (e8ac6c4 by George Shestayev)

## v11.29.0

* Update: AI Review marks each finding to fix or recommended, and recommendations wait for a person (d5782c1 by George Shestayev)

## v11.30.0

* Fix: added the list of allowed bots for AI analytics (2137a46 by George Shestayev)
* Fix: AI workflows take the label and 👀 off and say so when a run runs out of time (c056ed8 by George Shestayev)
* Update: AI Harness Hint posts at most one hint a week per person in each repository (2137a46 by George Shestayev)
* Update: improved AI analytics output to catch attention (2137a46 by George Shestayev)

## v11.31.0

* New: /ai-plan from=#N starts a plan from an earlier issue's plan (95437f8 by George Shestayev)
* Update: AI run report records how much each tool hands the agent (3a46970 by George Shestayev)
* Update: AI Plan and AI Implement's first build get a map of the repository's folders (c5bb809 by George Shestayev)
* Update: AI Plan and Implement read only the issue comments since the latest plan, and AI Review none (4b52df6 by George Shestayev)
* Update: AI Plan, Implement and Review read the repository's AGENTS.md (1ab45f2 by George Shestayev)
* Update: AI Implement rounds acting on review feedback run at medium effort (edba990 by George Shestayev)
* Update: AI Review reviews only what changed since its last review (f7bb9e5 by George Shestayev)
* Update: measured AI harness costs for the roadmap (9e3cecf by George Shestayev)
* Update: AI Implement writes a script when the same edit goes into many files (9e3cecf by George Shestayev)
* Update: AI workflows give the agent only the tools it uses; sub-agents and web search are off (090de50 by George Shestayev)

## v11.32.0

* Fix: AI Implement posts workflow changes as a git apply command (663c21e by George Shestayev)
* Update: added minimum restraint for php versions to fix security vulnerabilities (eb61b92 by George Shestayev)

## v11.32.1

* Fix: Docker images upgrade PEAR so PECL installs work on PHP 8.1 and 5.6 (ef224db by George Shestayev)
* Fix: a failed PROD image no longer holds back the other DEV images (ef224db by George Shestayev)

## v11.32.2

* Update: AI Plan stops asking about bugs outside the issue or work in another repository (b358384 by George Shestayev)

## v11.33.0

* New: introduced AI analytic tool to analyze CI failures (ad0638b by George Shestayev)

## v11.33.1

* Fix: fixed workflow syntax issue (736cb9c by George Shestayev)

## v11.33.2

* Fix: fixed checking workflow history (0ce5f96 by George Shestayev)

## v11.34.0

* Update: AI failure summary runs as its own workflow when a watched workflow fails (740d73d by George Shestayev)

## v11.35.0

* New: failure-history action says whether a failed job is flaky or broken, as JSON (7cbc684 by George Shestayev)
* Update: AI failure summary calls the API directly, so push and release runs get the explanation too (59e5ebd by George Shestayev)
* Update: rolling back ai-failure-summary to be an action again (e88564d by George Shestayev)

## v11.36.0

* Update: the shared workflows no longer run the AI failure summary; the calling workflow adds it as its last job (8a9cf26 by George Shestayev)

## v11.37.0

* Fix: failure-history calls a failure on a branch's first run broken-here when other branches pass (8d65c9a by George Shestayev)
* New: ai-affected-modules gives its summary as an output, and step_summary: false leaves it to the caller (8d65c9a by George Shestayev)

## v11.38.0

* New: send-event action sends an event about the job to the Events API (e777d1b by George Shestayev)

## v11.39.0

* Update: added ability to run prepare-release on a specified ref (7f77bd0 by George Shestayev)
* QA: roadmap shows the AI activity reports in Grafana (8e674ac by George Shestayev)

## v11.40.0

* Update: added ability to run publish npm on a specified ref (93e074b by George Shestayev)

## v11.41.0

* New: introduced release-flow workflow (ea500f1 by George Shestayev)

## v11.42.0

* Update: improving release flow to cover all the scenarios (37e75fa by George Shestayev)

## v11.42.1

* Update: added an ability to pass multiple qa workflows to the release flow (b8e9a25 by George Shestayev)

## v11.43.0

* Update: added a toggle for running tests in docker-qa-checks (6e82357 by George Shestayev)

## v11.44.0

* New: added github authentication for packages installation to avoid throttling (a07ebe8 by George Shestayev)
* Fix: fixed bad deafult composer_cache_dir in setup-app action
* Fix: fixed composer folder creation in install-packages action

## v11.44.1

* Update: improved release-flow to post a summary with the reason of failure (02dce49 by George Shestayev)

## v11.45.0

* New: introduced bump-dependencies workflow (d81f7ce by George Shestayev)

## v11.46.0

* Fix: ai-review reads issue comments since the plan, so an /ai-do override is not flagged as a plan mismatch (55a8131 by George Shestayev)
* Fix: replying in ai plan counts as decision (55a8131 by George Shestayev)
* New: adding release workflow and tracker to promote improved release process across all repos (0524c6b by George Shestayev)

## v11.47.0

* Fix: release-flow merges only the prepared commit (494720e by George Shestayev)
* Fix: release tracker requires checks on the branch head and merges exactly that commit (494720e by George Shestayev)
* Update: release-flow creates the release branch and tag with the release app (494720e by George Shestayev)
* Update: prepare-release outputs the commit it leaves the branch at (494720e by George Shestayev)

## v11.48.0

* New: auto-merge workflow merging dependency bumps once the required checks pass (bebb614 by George Shestayev)

## v11.49.0

* New: introduced task runner engine (435437d by George Shestayev)
* Update: AI harness supports clickup links (435437d by George Shestayev)
* Update: made possible to attach files to github release (435437d by George Shestayev)

## v1.49.1

* Fix: fixed task runner terminal (de8aaf6 by George Shestayev)
* Fix: fixed AI review complaining about commit message notation (de8aaf6 by George Shestayev)

## v11.50.0

* New: prepare-release sets the version in package.json files listed under release.npm_packages in _ci_environment.json, and on dependencies between them (c151f47 by George Shestayev)

## v11.52.0

* New: /ai-do on a pull request a person opened does the job asked for and pushes it to the branch (ai-assist.yml) (a046ebf by George Shestayev)
* New: ai-prepare-workspace and ai-hold-workflow-changes actions (8f219e2 by George Shestayev)

## v11.53.0

* New: ai-plan plans a ClickUp task in another repository and posts the plan on the task (cdbf34a by George Shestayev)
* Update: .idea settings removed (cdbf34a by George Shestayev)
* Update: plans moved out of this repo (cdbf34a by George Shestayev)
* Update: added license prohibiting use of this repo by 3rd party (cdbf34a by George Shestayev)

## v11.53.1

* Update: plans posted to ClickUp use ClickUp formatting instead of Markdown (39e2103 by George Shestayev)

## v11.53.2

* Update: ClickUp plan posted as overview, risks and steps comments, with replies to the risks read by the next plan (ae473bd by George Shestayev)
* Update: ClickUp plan posts QA criteria as their own comment, and its footer shows plain spaces (ae473bd by George Shestayev)

## v11.54.0

* Update: a rebuild started by the Docker image scan reports whether it cleared the critical vulnerabilities (0b96c29 by George Shestayev)
* Update: ai-review measures the change against the plan in the work order (4a4d925 by George Shestayev)
* Update: ai-implement branches are named after the work, and the issue finds its pull request through the handoff comment (5e5ab75 by George Shestayev)
* Update: ai-implement hands work over to a draft pull request with a work order, and rounds read only the pull request (bb7a02f by George Shestayev)

## v11.54.1

* Fix: release-tracker no longer reopens an issue for a release branch deleted by /abandon (4dbee6c by George Shestayev)

## v11.55.0

* New: ai-implement starts work from a ClickUp task, and ai-plan attaches the plan JSON to it (112815c by George Shestayev)

## v11.56.1

* Fix: AI implement started from a ClickUp task no longer fails looking for the issue's pull request (5af1127 by George Shestayev)

## v11.57.0

* New: introduced docker-image-cache CI action (8ce85e3 by George Shestayev)

## v11.58.0

* New: ai-plan scopes a ClickUp task first, and posts a scope splitting it across repositories when one repository is not enough (632f6b3 by George Shestayev)

## v11.58.1

* Update: the scope posted on a ClickUp task is a short list of repositories in order (6316faa by George Shestayev)

## v11.59.0

* New: release tracker releases a branch by itself once its release checks pass, with autoRelease (59d09b3 by George Shestayev)
* New: release-finish action, the merge and tag behind /release and autoRelease (59d09b3 by George Shestayev)

## v11.59.1

* Fix: xdebug is added to the PHP extensions with a comma, so setup-php installs it (#36) (0f57263 by Jeremy Tsang)
* Update: PHP QA checks run PHPUnit without coverage, and qa-ci-matrix no longer adds xdebug (905fcd0 by George Shestayev)

## v11.60.0

* BREAKING: PROD Docker images no longer include Node, Yarn or the config helper; they are in the DEV images (8302468 by George Shestayev)
* Fix: DEV images no longer run apk, which does not exist on their Debian base (8302468 by George Shestayev)
* Fix: DEV images no longer run apk, which does not exist on their Debian base (fcfaf7f by George Shestayev)
* New: compose-deploy workflow deploys one directory over SSH and runs Docker Compose and the deploy commands from _ci_environment.json (8c01863 by George Shestayev)
* Update: DEV images take Node, npm and Yarn from the official node image instead of nvm, and keep a stub nvm.sh for scripts that load it (8302468 by George Shestayev)
* Update: Docker images skip recommended packages, apt lists and npm caches, and nano is in the DEV images only (8302468 by George Shestayev)
* Update: Docker images skip recommended packages, apt lists and npm caches, and nano is in the DEV images only (fcfaf7f by George Shestayev)

## v11.61.0

* Update: bump dependencies job now accepts changelog (6c37e56 by George Shestayev)
* Update: introducing PHP QA checks result, so that we can require it to pass in the libraries (6c37e56 by George Shestayev)
* Update: disabling automerge for major releases (6c37e56 by George Shestayev)

## v11.61.1

* Update: updating php version in the runner to the latest version (1309036 by George Shestayev)

## v11.61.2

* Fix: PHP QA checks pass the setup-php update setting as an environment variable, so the latest PHP patch is installed (edcc13a by George Shestayev)

## v11.62.0

* New: release tracker pullRequest check (2ac336a by George Shestayev)
* New: release tracker mentioned who started the release when a check failed (2ac336a by George Shestayev)
* New: bump-dependencies title input (2ac336a by George Shestayev)

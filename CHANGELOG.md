<!-- markdownlint-disable --><!-- textlint-disable -->

# 📓 Changelog

All notable changes to this project will be documented in this file. See
[Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.0.0](https://github.com/namecoder1/sanity-plugin-i18n/compare/v2.2.0...v3.0.0) (2026-12-28)

### ⚠ BREAKING CHANGES

- peerDependencies now require sanity ^6.28.0 || ^7.0.0 and react ^19.2.2,
  and engines require Node.js >=22.12. Studios on 6.10-6.27 can stay on version 2.

Co-authored-by: Cursor Agent <cursoragent@cursor.com>

### Features

- support Sanity Studio v6 and v7 ([#7](https://github.com/namecoder1/sanity-plugin-i18n/issues/7)) ([db1207a](https://github.com/namecoder1/sanity-plugin-i18n/commit/db1207ae9707dd028185c21ef70bc31a58864588))

### Bug Fixes

- require the @sanity/ui and @sanity/icons versions Studio 6.28 ships ([#8](https://github.com/namecoder1/sanity-plugin-i18n/issues/8)) ([b42826f](https://github.com/namecoder1/sanity-plugin-i18n/commit/b42826fe3ba960b2257c0278c766c4fe9523c90f))

## [2.2.0](https://github.com/namecoder1/sanity-plugin-i18n/compare/v2.1.2...v2.2.0) (2026-10-28)

### Features

- translate the plugin interface (Studio locale, Italian included) ([#5](https://github.com/namecoder1/sanity-plugin-i18n/issues/5)) ([9ac5b0d](https://github.com/namecoder1/sanity-plugin-i18n/commit/9ac5b0da7ebb38f7a050b82c8b67381e1ffdc5f9))

## [2.1.2](https://github.com/namecoder1/sanity-plugin-i18n/compare/v2.1.1...v2.1.2) (2026-10-28)

### Bug Fixes

- remove a language entry when its text is deleted instead of storing an empty value ([#4](https://github.com/namecoder1/sanity-plugin-i18n/issues/4)) ([751fe58](https://github.com/namecoder1/sanity-plugin-i18n/commit/751fe5805338e6854f75229cc8b7270cbf726e17))

## [2.1.1](https://github.com/namecoder1/sanity-plugin-i18n/compare/v2.1.0...v2.1.1) (2026-10-26)

### Bug Fixes

- keep rich-text translations up to date after publishing ([#3](https://github.com/namecoder1/sanity-plugin-i18n/issues/3)) ([af4aad3](https://github.com/namecoder1/sanity-plugin-i18n/commit/af4aad31dafc958e3b0ffbfce5e530d06e80a648))

## [2.1.0](https://github.com/namecoder1/sanity-plugin-i18n/compare/v2.0.1...v2.1.0) (2026-10-26)

### Features

- configurable internationalized rich text ([#2](https://github.com/namecoder1/sanity-plugin-i18n/issues/2)) ([1592ee2](https://github.com/namecoder1/sanity-plugin-i18n/commit/1592ee205d9b00368ff0f212b368ceec797e9383))

## [2.0.1](https://github.com/namecoder1/sanity-plugin-i18n/compare/v2.0.0...v2.0.1) (2026-08-29)

### Bug Fixes

- point the package homepage at the Sanity Exchange listing ([4c833ec](https://github.com/namecoder1/sanity-plugin-i18n/commit/4c833ece6872ea67e2cc15b0f77391b7be293b7e))

## [2.0.0](https://github.com/namecoder1/sanity-plugin-i18n/compare/v1.1.1...v2.0.0) (2026-08-29)

### ⚠ BREAKING CHANGES

- peerDependencies now require sanity ^6.10.0 and react ^19.2, and
  @portabletext/editor moves from dependencies to peerDependencies. Studios on Sanity 5,
  on 6.0-6.9, or on React 18 are no longer supported; those combinations already pulled a
  conflicting second copy of @sanity/ui or @portabletext/editor into the bundle.

### Features

- form integration, recursive field discovery, and a framework-free core entry ([#1](https://github.com/namecoder1/sanity-plugin-i18n/issues/1)) ([cc5b629](https://github.com/namecoder1/sanity-plugin-i18n/commit/cc5b629e08a7d889f97f9c2f061576f8e8f95dab))

## [1.1.1](https://github.com/namecoder1/sanity-plugin-i18n/compare/v1.1.0...v1.1.1) (2026-08-28)

### Bug Fixes

- document how to fix the broken document preview ([5d9eccc](https://github.com/namecoder1/sanity-plugin-i18n/commit/5d9ecccacdd6a2afa30bd5a62367d665e9fe09be))

## [1.1.0](https://github.com/namecoder1/sanity-plugin-i18n/compare/v1.0.4...v1.1.0) (2026-08-28)

### Features

- export optional structure helpers for a dedicated Language Settings entry ([4ec30f2](https://github.com/namecoder1/sanity-plugin-i18n/commit/4ec30f2a2a8253806a7d32a9689fefd9a2e5537f))

## [1.0.4](https://github.com/namecoder1/sanity-plugin-i18n/compare/v1.0.3...v1.0.4) (2026-08-28)

### Bug Fixes

- correctly prevent duplicate Language Settings documents ([7c2d69c](https://github.com/namecoder1/sanity-plugin-i18n/commit/7c2d69c07700d3cfb940d02c61f2197c68da57d4))

## [1.0.3](https://github.com/namecoder1/sanity-plugin-i18n/compare/v1.0.2...v1.0.3) (2026-08-28)

### Bug Fixes

- make Language Settings a true singleton ([3204222](https://github.com/namecoder1/sanity-plugin-i18n/commit/3204222ce31f61f8c06a99ab4055d33904344ead))
- translate Studio UI strings to English ([91e38a1](https://github.com/namecoder1/sanity-plugin-i18n/commit/91e38a1cf14772f4f9af6ff13e558d40353c66e0))

## [1.0.2](https://github.com/namecoder1/sanity-plugin-i18n/compare/v1.0.1...v1.0.2) (2026-08-28)

### Bug Fixes

- enable real releases (remove semantic-release --dry-run) ([65c7adf](https://github.com/namecoder1/sanity-plugin-i18n/commit/65c7adf9b6a92b1c27f06a706046cf1c7893be16))
- hoist conventional-changelog-conventionalcommits as a direct devDependency ([9c73079](https://github.com/namecoder1/sanity-plugin-i18n/commit/9c730791649ddd0fa7231a41ab970fe8c906864d))
- pin conventional-changelog-conventionalcommits to unblock releases ([70d8cbe](https://github.com/namecoder1/sanity-plugin-i18n/commit/70d8cbe56bfdabaa384ce7d14ed8408003f5a2c8))
- widen react peer dependency to allow React 19 ([b47bd6b](https://github.com/namecoder1/sanity-plugin-i18n/commit/b47bd6b5727256fb41ef0046a9fa6fea2a886e87))

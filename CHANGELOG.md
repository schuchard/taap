# 1.3.0

- Add native ES module imports and matching TypeScript declarations. Keep the
  existing CommonJS entry, browser global, legacy bundles and all 12 functions.
- Preserve the 1.2 guard signatures and tag behavior. Document boxed primitives,
  custom tags, generic assumptions and other limits in the README.
- Keep zero runtime dependencies. Test Node.js 22, 24 and 26 with TypeScript
  5.9, 6.0 and 7.1. The consumer installation floor remains Node.js 12.
- Replace the old build and test tools. Check the installed tarball, enforce
  coverage and bundle size limits, and require manual npm release approval.

# [1.2.0](https://github.com/schuchard/taap/compare/v1.1.0...v1.2.0) (2020-07-10)


### Features

* **docs:** update with link to repo ([1f527a2](https://github.com/schuchard/taap/commit/1f527a25ab5241b8c6bff633f79ce6ad9612d664))

# [1.1.0](https://github.com/schuchard/taap/compare/v1.0.3...v1.1.0) (2020-07-07)


### Features

* add BigInt support ([a8f934c](https://github.com/schuchard/taap/commit/a8f934c9e1b54cc2eec2c62a77c930e0431d8522))

## [1.0.3](https://github.com/schuchard/taap/compare/v1.0.2...v1.0.3) (2020-07-07)


### Bug Fixes

* add homepage ([ca146ac](https://github.com/schuchard/taap/commit/ca146ac2cb89ca8cf86748bb5f08187a1c085747))

## [1.0.2](https://github.com/schuchard/taap/compare/v1.0.1...v1.0.2) (2020-07-07)


### Bug Fixes

* **ci:** docs deploy ([2022caa](https://github.com/schuchard/taap/commit/2022caa7ca9dfe731f9658cb9eeec3f714caf606))

## [1.0.1](https://github.com/schuchard/taap/compare/v1.0.0...v1.0.1) (2020-07-07)


### Bug Fixes

* **ci:** doc deploy ([758b817](https://github.com/schuchard/taap/commit/758b8170580c358047045ce286dd76c89b39ca09))
* **ci:** doc deploy ([1bf1983](https://github.com/schuchard/taap/commit/1bf19831ad741a44fe4bcffa973c55d99e0ebff0))
* **ci:** docs deploy ([4897c9a](https://github.com/schuchard/taap/commit/4897c9a58bbcc178d39c1bdfa0d46d94689a1f94))
* **ci:** docs deploy ([0815857](https://github.com/schuchard/taap/commit/08158573c064acf362bf18ef5e0c56420ea4424b))
* **ci:** docs deploy ([38bb42e](https://github.com/schuchard/taap/commit/38bb42e1bf0cc33016f07421e29563c08689557f))
* **ci:** docs deploy ([fe9e070](https://github.com/schuchard/taap/commit/fe9e070d0d82082e5d03014b89f266f56c2d0010))
* **ci:** docs deploy ([0adc318](https://github.com/schuchard/taap/commit/0adc318383b7667b90b00ff6d369969517b1341d))
* **ci:** docs deploy ([e154590](https://github.com/schuchard/taap/commit/e1545906355463bf41336e1619e4d395f836fe89))
* **ci :** docs deploy ([0a0fe3f](https://github.com/schuchard/taap/commit/0a0fe3f42217ad78bf1f8bdac56642a4e265c1ab))

# 1.0.0 (2020-07-07)


### Features

* api, tests, ci/cd scripts, docs ([0badc6d](https://github.com/schuchard/taap/commit/0badc6df863314e3ace04ce4b1ce848a550d52b4))
* init and update project, add src files and specs ([6d6cc15](https://github.com/schuchard/taap/commit/6d6cc15767bfbfef82c2bda1de0d78843fc76650))

# [1.0.0-beta.10](https://github.com/schuchard/taap/compare/v1.0.0-beta.9...v1.0.0-beta.10) (2020-07-07)


### Features

* **docs:** deploy docs site ([83f4ccc](https://github.com/schuchard/taap/commit/83f4ccc37201d5e70b8ea859373604a6c8c827ba))

# [1.0.0-beta.9](https://github.com/schuchard/taap/compare/v1.0.0-beta.8...v1.0.0-beta.9) (2020-07-07)


### Features

* add TaapType type for getting type info ([37d2be5](https://github.com/schuchard/taap/commit/37d2be5aa2cf3daa497d58303265bd2cffef21f6))

# [1.0.0-beta.8](https://github.com/schuchard/taap/compare/v1.0.0-beta.7...v1.0.0-beta.8) (2020-07-07)


### Bug Fixes

* **object:** extend from Record ([6c7e60e](https://github.com/schuchard/taap/commit/6c7e60e00587966e2ff3424e20f7495e094eee3d))

# [1.0.0-beta.7](https://github.com/schuchard/taap/compare/v1.0.0-beta.6...v1.0.0-beta.7) (2020-07-06)


### Features

* **ci:** dist files ([ed3e039](https://github.com/schuchard/taap/commit/ed3e039b4de022b7c9f43991faa536c5d04260b3))

# [1.0.0-beta.6](https://github.com/schuchard/taap/compare/v1.0.0-beta.5...v1.0.0-beta.6) (2020-07-06)


### Features

* fix build command ([8eebde6](https://github.com/schuchard/taap/commit/8eebde6b071130355e9000140cf6f9f3f9adf4d0))

# [1.0.0-beta.5](https://github.com/schuchard/taap/compare/v1.0.0-beta.4...v1.0.0-beta.5) (2020-07-06)


### Features

* build ([31a5ddb](https://github.com/schuchard/taap/commit/31a5ddbc0956819e4d209fc3f3ffa62cfd1ef360))
* **ci:** npm changes ([9d546cf](https://github.com/schuchard/taap/commit/9d546cf9d28a2ad6917dda0ba4424af2ca9c542f))

# [1.0.0-beta.4](https://github.com/schuchard/taap/compare/v1.0.0-beta.3...v1.0.0-beta.4) (2020-07-06)


### Features

* **ci:** include build step in release ([0dd3952](https://github.com/schuchard/taap/commit/0dd3952382fc062bf4f1eb284d2e6d7c67d8b607))

# [1.0.0-beta.3](https://github.com/schuchard/taap/compare/v1.0.0-beta.2...v1.0.0-beta.3) (2020-07-06)


### Features

* **ci:** add new glob pattern for dist folder ([b22dc8a](https://github.com/schuchard/taap/commit/b22dc8a16dbd11b184c4b8879d1297d9c8b28627))

# [1.0.0-beta.2](https://github.com/schuchard/taap/compare/v1.0.0-beta.1...v1.0.0-beta.2) (2020-07-06)


### Features

* **ci:** add dist folder ([39b90e4](https://github.com/schuchard/taap/commit/39b90e443407d4ae28807c031a232d71c203c27e))

# 1.0.0-beta.1 (2020-07-06)


### Features

* init and update project, add src files and specs ([6d6cc15](https://github.com/schuchard/taap/commit/6d6cc15767bfbfef82c2bda1de0d78843fc76650))

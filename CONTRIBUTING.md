# Contributing

Use Node.js 22.22 or later on the 22, 24 or 26 line and npm 10.9.3 or later.
The lockfile selects TypeScript 7.1.2. CI also checks 5.9.3 and 6.0.3 on each Node.js line.

```sh
npm ci --ignore-scripts
npm run check
npm audit
```

The checks lint the source, check types, build the package and run the runtime tests.
Node enforces 100% line, branch and function coverage on the compiled guards.
Run `npm test` to rebuild and check runtime behavior after you edit the source.

The last step of `npm run check` packs the release and installs it offline in a
temporary consumer. It checks package contents, dependencies, the 1,250-byte gzip
limit per bundle, runtime imports, browser use and strict TypeScript narrowing.
The tarball stays in the repository root for inspection.

Add runtime cases to `test/taap.test.mjs` and type checks to
`test/consumer/contracts.ts`. Open a pull request against `master`. Describe any
change to runtime behavior or declarations. See the [release guide](RELEASING.md)
for publication steps.

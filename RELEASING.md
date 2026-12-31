# Release taap

Pushes and pull requests only run CI. The manual GitHub Actions workflow stages the
tested tarball on npm. A maintainer must approve the staged version separately.

## One-time setup

1. Create the GitHub environment `npm`. Restrict deployments to `master` and
   require a reviewer. Protect changes to the release workflow.
2. In the npm settings for `taap`, configure a
   [GitHub Actions trusted publisher](https://docs.npmjs.com/trusted-publishers/)
   for `schuchard/taap`, workflow `release.yml`, environment `npm`.
   Allow staging only. Leave direct publication and tag management disabled.
3. Enable two-factor authentication for the approving npm account. After the
   switch, revoke the old automation token and remove the unused `NPM_TOKEN`
   repository secret.

## Prepare and verify

1. Set the version in both package files. Update the changelog. Use a minor
   version for compatible additions and a major version for breaking changes.
2. Run the [local checks](CONTRIBUTING.md). With npm 11.21.3, rehearse staging
   without uploading anything. For 1.3.0, run
   `npm stage publish ./taap-1.3.0.tgz --dry-run --offline --ignore-scripts --access public`.
3. Review the file list, gzip sizes, declarations and integrity value. Confirm
   the version is unused. Merge the reviewed change into `master` after CI passes.

## Stage and approve

1. Run **Stage npm release** on `master`. Enter the exact version without `v`.
   Check the commit in the run before approving the GitHub environment.
2. The workflow repeats the matrix and takes the tarball from Node 26 with the
   locked compiler. Only the staging job can request an OIDC token. It checks
   the name and version, then stages that archive with provenance.
3. Use `npm stage list taap` and `npm stage view <stage-id>`. Check the version,
   source commit, integrity against the CI log and intended `latest` tag. If a
   check fails, stop and use `npm stage reject <stage-id>`.
4. When ready to make the version public, use `npm stage approve <stage-id>`
   with two-factor authentication. See [npm staged publishing](https://docs.npmjs.com/cli/v11/commands/npm-stage/).
5. Verify `npm view taap@<version> dist.integrity` and `npm view taap dist-tags`.
   Install that exact version in a clean consumer and repeat the import checks.
   Tag the verified workflow commit as `v<version>` and use the changelog for the GitHub release.

If a published version has a regression, move `latest` back to the previous
verified version with `npm dist-tag add taap@<previous-version> latest`. Deprecate
the affected version with a warning and publish a corrected patch. Changing the
tag does not change existing lockfiles. Never reuse a published version number.

## Dependency review for 1.3.0

The new lockfile supersedes all 17 open dependency PRs from the previous toolchain.
Each of these packages is absent from the replacement dependency graph.

| PRs in order | Packages in the same order |
| --- | --- |
| #12 through #16 | y18n, handlebars, hosted-git-info, browserslist, ws |
| #17 through #20 | normalize-url, glob-parent, path-parse, tmpl |
| #21 through #24 | i, shelljs, semantic-release, jsdom |
| #25 through #28 | node-fetch, decode-uri-component, qs, json5 |

The review of the old lockfile found 92 open GitHub alerts across 40 packages.
The replacement removes 39 of those packages. Rollup 5.2.1 is outside both
reported ranges (below 2.79.2 and below 2.80.0). The clean npm audit reported
zero vulnerabilities. After merge, check the new default-branch scan and close
any remaining superseded PRs. Investigate remaining alerts individually.

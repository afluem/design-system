# Security policy

## Reporting a vulnerability

Please report vulnerabilities privately through GitHub: open the
repository's **Security** tab and choose **Report a vulnerability**. A
private report lets a fix ship before the details are public.

Include the file or recipe involved, the input that triggers the problem,
and what it causes.

This is a volunteer project with no guaranteed response time. Reports are
handled as soon as a maintainer can, and fixes are released before details
are published.

## Supported versions

Only the `main` branch receives fixes.

## Scope

The design system ships CSS, generated SVG and PNG files and build
scripts. In scope:

- a build script (`packages/tokens/build.mjs`, `packages/brand/build.mjs`,
  `packages/brand/raster.sh`) that writes outside the repository or its
  temporary directory, or sends data anywhere;
- the story tests (`just visual`): the server in `storybook/tests/serve.mjs`
  answering on anything but 127.0.0.1 or serving a file outside
  `storybook/dist`, or the container image running without its digest;
- a workflow under `.github/workflows` that grants more than the
  permissions it declares, or runs code from a pull request with write
  access;
- the `release` workflow publishing anything but the tarballs its own
  `pack` job built from `main`, or holding `id-token: write` outside the
  `publish` job and the Pages `deploy` job, which check out no code and
  install nothing.

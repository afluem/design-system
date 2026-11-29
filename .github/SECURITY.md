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

The design system ships CSS, generated SVG and PNG files, Hugo templates
and build scripts. In scope:

- script injection or HTML injection through a Hugo shortcode parameter
  or the copy script in the kit's head partial;
- a file outside the repository served by `just preview`
  (`preview/serve.mjs`), or any address other than `127.0.0.1` it listens
  on;
- a build script (`packages/tokens/build.mjs`, `packages/brand/build.mjs`,
  `packages/brand/raster.sh`) that writes outside the repository or its
  temporary directory, or sends data anywhere other than Google Fonts;
- a workflow under `.github/workflows` that grants more than the
  permissions it declares, or runs code from a pull request with write
  access.

Content a docs site writes inside shortcodes is trusted: the kit renders
the inner HTML of `example` and `receipt` as written.

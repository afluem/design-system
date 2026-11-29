set shell := ["bash", "-euo", "pipefail", "-c"]

hugo := "github.com/gohugoio/hugo@v0.170.1"

[private]
default:
    @just --list

[doc("Install the pinned dependencies from the lockfile")]
install:
    pnpm install --frozen-lockfile

[doc("Build the tokens into packages/tokens/dist, then regenerate the mark files")]
build:
    pnpm --filter @ehloguild/tokens build
    pnpm --filter @ehloguild/brand build

[doc("Rasterize the mark into favicons and transparent PNG marks and lockups (macOS, needs Chrome and Pillow); commit the result")]
raster: build
    packages/brand/raster.sh

[doc("Format and fix lint in place")]
fmt:
    pnpm exec biome check --write .

[doc("Lint, token build with the contrast gate, mark up to date, the Hugo kit fixture build and the Storybook build")]
check:
    pnpm exec biome ci .
    pnpm --filter @ehloguild/tokens build
    pnpm --filter @ehloguild/brand check
    just kit-check
    just storybook-build

[doc("Build the tokens, then serve the Storybook on http://localhost:6006/")]
storybook: build
    pnpm --filter @ehloguild/storybook dev

[doc("Build the Storybook into storybook/dist, the site the Pages workflow publishes")]
storybook-build: build
    pnpm --filter @ehloguild/storybook build

[private]
kit-check: build
    #!/usr/bin/env bash
    set -euo pipefail
    tmp="$(mktemp -d)"
    trap 'rm -rf "$tmp"' EXIT
    cp -R templates/hugo/fixture/. "$tmp/"
    just hugo-kit "$tmp" >/dev/null
    cd "$tmp" && go run {{hugo}} --gc --minify --quiet

[doc("Copy the Hugo and Hextra kit into a project's docs directory, for example ../smtpcheck/docs")]
hugo-kit docs: build
    mkdir -p "{{docs}}/assets/css" "{{docs}}/layouts/_shortcodes" "{{docs}}/layouts/_partials/custom" "{{docs}}/static/images"
    cat packages/tokens/dist/hextra.css packages/ui/src/components.css > "{{docs}}/assets/css/custom.css"
    cp templates/hugo/layouts/_shortcodes/*.html "{{docs}}/layouts/_shortcodes/"
    cp templates/hugo/layouts/_partials/custom/head-end.html "{{docs}}/layouts/_partials/custom/head-end.html"
    cp packages/brand/assets/mark.svg "{{docs}}/static/images/logo.svg"
    cp packages/brand/assets/mark.svg "{{docs}}/static/images/logo-dark.svg"
    cp packages/brand/assets/mark.svg "{{docs}}/static/favicon.svg"
    cp packages/brand/assets/favicons/* "{{docs}}/static/"
    @echo "hugo-kit: merge templates/hugo/hugo.yaml into {{docs}}/hugo.yaml by hand"

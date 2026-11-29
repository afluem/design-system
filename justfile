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

[doc("Build, then serve the living style guide on http://127.0.0.1:4321/preview/ and open it")]
preview: build
    node preview/serve.mjs

[doc("Rasterize the mark into favicons and transparent PNG marks and lockups (macOS, needs Chrome and Pillow); commit the result")]
raster: build
    packages/brand/raster.sh

[doc("Format and fix lint in place")]
fmt:
    pnpm exec biome check --write .

[doc("Lint, token build with the contrast gate, mark up to date, docs kit up to date, docs build")]
check:
    pnpm exec biome ci .
    pnpm --filter @ehloguild/tokens build
    pnpm --filter @ehloguild/brand check
    just docs-kit-check
    just docs-build

[doc("Regenerate the kit files and token data that the docs site commits")]
docs-kit: build
    just hugo-kit docs
    mkdir -p docs/data/eg
    cp packages/tokens/dist/tokens.json packages/tokens/dist/contrast.json docs/data/eg/

[doc("Refresh the docs kit, then serve the documentation site with live reload")]
docs: docs-kit
    cd docs && go run {{hugo}} server

[doc("Build the documentation site into docs/public (Go only, as CI runs it)")]
docs-build:
    cd docs && go run {{hugo}} --gc --minify --quiet

[private]
docs-kit-check:
    #!/usr/bin/env bash
    set -euo pipefail
    tmp="$(mktemp -d)"
    trap 'rm -rf "$tmp"' EXIT
    just hugo-kit "$tmp" >/dev/null 2>&1
    mkdir -p "$tmp/data/eg"
    cp packages/tokens/dist/tokens.json packages/tokens/dist/contrast.json "$tmp/data/eg/"
    stale=0
    while IFS= read -r f; do
      rel="${f#"$tmp"/}"
      if ! cmp -s "$f" "docs/$rel"; then
        echo "docs: $rel is out of date, run just docs-kit"
        stale=1
      fi
    done < <(find "$tmp" -type f)
    exit "$stale"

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

set shell := ["bash", "-euo", "pipefail", "-c"]

playwright_version := "1.65.1"
playwright_image := "mcr.microsoft.com/playwright:v" + playwright_version + "-noble@sha256:1507cbfc550a63a6b7396791ca4f00df17beb56342d2447b3f106c306f525579"


[private]
default:
    @just --list

[doc("Install the pinned dependencies from the lockfile")]
install:
    pnpm install --frozen-lockfile

[doc("Build the tokens into packages/tokens/dist, then regenerate the mark files")]
build:
    pnpm --filter @afluem/tokens build
    pnpm --filter @afluem/brand build

[doc("Rasterize the mark into favicons and transparent PNG marks and lockups (macOS, needs Chrome and Pillow); commit the result")]
raster: build
    packages/brand/raster.sh

[doc("Format and fix lint in place")]
fmt:
    pnpm exec biome check --write .

[doc("Lint, token build with the contrast gate, mark up to date, the type scale gate, React typecheck and tests, the packed packages, and the Storybook build")]
check:
    pnpm exec biome ci .
    pnpm --filter @afluem/tokens build
    pnpm --filter @afluem/brand check
    pnpm --filter @afluem/ui check
    pnpm --filter @afluem/react typecheck
    pnpm --filter @afluem/react test
    pnpm --filter @afluem/storybook typecheck
    just package-check
    just storybook-build

[doc("Build the tokens, then serve the Storybook on http://localhost:6006/")]
storybook: build
    pnpm --filter @afluem/storybook dev

[doc("Build the Storybook into storybook/dist, the site the Pages workflow publishes")]
storybook-build: build
    pnpm --filter @afluem/storybook build

[doc("Compare every story with its reference screenshot and run axe, in the pinned Playwright container (needs Docker)")]
visual *args: storybook-build
    test "$(node -p "require('./storybook/node_modules/@playwright/test/package.json').version")" = "{{ playwright_version }}" || { echo "visual: @playwright/test and playwright_version in the justfile differ; update both and the image digest"; exit 1; }
    docker run --rm --init --ipc=host --platform linux/arm64 -v "$PWD":/work -w /work/storybook -e HOME=/tmp -e CI=1 --user "$(id -u):$(id -g)" {{ playwright_image }} node node_modules/@playwright/test/cli.js test {{ args }}

[doc("Rewrite the reference screenshots after an intended visual change; review the image diff before committing")]
visual-update: (visual "--update-snapshots")

[doc("Everything CI runs: check, then the story screenshots and axe")]
check-ci: check visual

[doc("Build the three published packages and pack them into dist-packages/, as the release does")]
pack: build
    pnpm --filter @afluem/react build
    rm -rf dist-packages && mkdir dist-packages
    for p in tokens ui react; do (cd packages/$p && pnpm pack --pack-destination ../../dist-packages >/dev/null); done
    ls dist-packages

[doc("Lint the packed packages: publint on each, Are the Types Wrong on the two with types")]
package-check: pack
    for t in dist-packages/*.tgz; do pnpm exec publint run "$t" --strict; done
    pnpm exec attw dist-packages/afluem-tokens-*.tgz --profile esm-only --no-definitely-typed --exclude-entrypoints tokens.css tailwind.css
    pnpm exec attw dist-packages/afluem-react-*.tgz --profile esm-only --no-definitely-typed --include-entrypoints $(cd packages/react/src && ls -d */ | tr -d / | grep -v '^internal$' | tr '\n' ' ')

[doc("Write a changeset for a change to a published package")]
changeset:
    pnpm exec changeset

[doc("Turn the pending changesets into versions and CHANGELOG.md entries; commit the result")]
version:
    pnpm exec changeset version
    pnpm install --lockfile-only

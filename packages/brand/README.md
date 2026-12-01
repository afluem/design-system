# @afluem/brand

The Afluem mark as files: one SVG, PNG marks and lockups, the glyph, the
avatar and the favicons, and the page icons and alert glyphs as SVG. No
JavaScript.

```sh
npm install @afluem/brand
```

| File                                                                                        | What                                                                        |
| ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `mark.svg`                                                                                  | The mark, 32 units square; the source of every other file                   |
| `avatar.svg`                                                                                | The airmail face filling the square, for services that crop their own shape |
| `glyph.svg`                                                                                 | The brush circle alone, one color, for uses where the stamp does not fit    |
| `favicons/favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`                            | Browser tabs                                                                |
| `favicons/apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png` | Home screens                                                                |
| `png/mark-{16,32,64,128,256,512,1024}.png`                                                  | The mark on a transparent ground                                            |
| `png/lockup-on-light.png`, `png/lockup-on-dark.png`                                         | The mark with the wordmark                                                  |
| `png/avatar-512.png`, `png/avatar-1024.png`                                                 | The avatar, opaque                                                          |
| `png/glyph-on-light-1024.png`, `png/glyph-on-dark-1024.png`                                 | The glyph in ink and in paper, transparent                                  |
| `icons/<name>.svg`                                                                          | A page icon, one brush stroke in `currentColor`, for 16 to 24px             |
| `icons/display/<name>.svg`                                                                  | The same icon with a thinner lift, from 32px                                |
| `icons/alert/<tone>.svg`                                                                    | The glyph of an alert (`info`, `warn`, `fail`), one brush stroke, for 30px  |

A bundler imports a file by its path, such as `@afluem/brand/mark.svg`. A
build script copies from `node_modules/@afluem/brand/assets`.

The files are generated from the geometry in this repository; they are not
edited by hand. The mark is the same in light and dark themes.

Rules for the mark: [design.md](https://github.com/afluem/design-system/blob/main/design.md), section Logo.
The icon names, the page each one stands for and the alert glyphs are in the
section Iconography.
The code is under Apache-2.0, which grants no right to use the Afluem name
or mark to identify another project.

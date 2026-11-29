# Changelog

`@afluem/tokens`, `@afluem/brand`, `@afluem/ui` and `@afluem/react` share one
version.

## [0.2.0](https://github.com/afluem/design-system/compare/v0.1.1...v0.2.0) (2026-11-29)


### Added

* **brand:** publish the mark and favicons as @afluem/brand ([c04cada](https://github.com/afluem/design-system/commit/c04cadad0874f1f4cfd8565c65996855a6fd45b8))

## [0.1.1](https://github.com/afluem/design-system/compare/v0.1.0...v0.1.1) (2026-11-29)


### Documentation

* say the packages are on npm and how to force a release ([011b2b0](https://github.com/afluem/design-system/commit/011b2b07d8a77d7fe8bbc2a9d089f639ffc3480a))

## 0.1.0 (2026-11-29)

### Added

- First release: the tokens with their contrast gate, every component as plain CSS, and the console components in React on Base UI. ([3b1fd76](https://github.com/afluem/design-system/commit/3b1fd762712fb06815243d1d36cc5f193b504997))
- Add the agent chat (`Thread`, `Message`, `FileAttachment`, `Readout`, `Proposal`, `Composer`), the journey canvas (`Journey`, `JourneyNode`, `JourneyEdge`, `JourneyBranch`, `JourneyPath`, `JourneyExit`, `JourneyAdd`), `RubberStamp` and `Tag`. `Timeline` takes `lead` and `flush`, `PanelRow` takes `note`, `DataTable` takes `layout`. New classes: `af-node-select`, `af-timeline--flush`, `af-stack--tight`, `af-stack--loose` and `af-row`. ([c4e706b](https://github.com/afluem/design-system/commit/c4e706b60a4d84d2da9fdc4107616d734ae7b51d))
- Add `Tabs`, `Card`, `Timeline`, `Panel`, `KeyValue`, `DnsRecord`, `CopyButton`, `Metric` and `Progress`. Card and panel titles may be an `h2`; `af-card-body` pads a card's content. ([e4affa9](https://github.com/afluem/design-system/commit/e4affa9d1989335f9be62ae795424c7f43f1f1f1))
- Add the form components (`Field`, `Input`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `FileDrop`), `Alert` and `ItemList`. `Metric` takes `href`. New classes: `af-form`, `af-choices` and `af-columns--lead`. ([79e95d5](https://github.com/afluem/design-system/commit/79e95d52fb575fd51fc4d0f99fc9260b87b60daa))
- Add `PageHeader`, `Toolbar`, `Segmented` and `IconButton`. `Status` takes its own icon, `DataTable` columns take a `detail` line, and `Pager` can show the keys hint. The search of a toolbar is 320px wide. ([5236465](https://github.com/afluem/design-system/commit/5236465d6e60089365a5eb48111eaec239d7ffb8))
- Add `BarChart`, `Legend`, `Sparkline`, `Attention`, `SecretField` and `PanelRow`. `Metric` takes `tone` and `spark`; `DataTable` takes `bare`. New classes: `af-stack`, `af-detail--wide`, and legend swatches by `data-tone`. ([0d0b56d](https://github.com/afluem/design-system/commit/0d0b56d1b918707ca3282b6541e5688da8a8ab2b))
- Add `SettingsShell`, the `Menu` parts and `Identity`. `SecretDialog` opens with the focus on Copy key. New classes: `af-identity`, `af-strong`, `af-menu-item--danger` and `af-kv--wide`. ([fa33be4](https://github.com/afluem/design-system/commit/fa33be4462fbd54f3ce1819cf7dd103791be6673))
- Add `Tooltip`; `Button` takes `focusableWhenDisabled`. New classes: `af-tooltip-popup` and `af-narrow`. ([868d0f5](https://github.com/afluem/design-system/commit/868d0f5cce66573552a70772d347789f66a2b32e))
- Add `Checklist`, `EmailPreview` with `Device`, and the template editor (`TemplateEditor`, `EditorRow`, `EditorBlock`, `EmailMeta`, `ChangeNote`, `AuthorShare`). `PanelRow` no longer needs a value. New class: `af-change-actions`. ([fed62c6](https://github.com/afluem/design-system/commit/fed62c64ab4093ff36e3c6371fe51854377da224))

### Changed

- `af-detail` is gone: `af-split` is the one layout for content with a side panel, with `--narrow` for a 320px panel. `af-attention` is renamed `af-item-list`, the class both `Attention` and `ItemList` render. Rules that said the same thing twice are merged; nothing looks different. ([ebfd7e8](https://github.com/afluem/design-system/commit/ebfd7e82b67c8f0d7d185831411dcadde48055ea))

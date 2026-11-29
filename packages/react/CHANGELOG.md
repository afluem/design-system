# @afluem/react

## 0.1.0

### Minor Changes

- c4e706b: Add the agent chat (`Thread`, `Message`, `FileAttachment`, `Readout`, `Proposal`, `Composer`), the journey canvas (`Journey`, `JourneyNode`, `JourneyEdge`, `JourneyBranch`, `JourneyPath`, `JourneyExit`, `JourneyAdd`), `RubberStamp` and `Tag`. `Timeline` takes `lead` and `flush`, `PanelRow` takes `note`, `DataTable` takes `layout`. New classes: `af-node-select`, `af-timeline--flush`, `af-stack--tight`, `af-stack--loose` and `af-row`.
- e4affa9: Add `Tabs`, `Card`, `Timeline`, `Panel`, `KeyValue`, `DnsRecord`, `CopyButton`, `Metric` and `Progress`. Card and panel titles may be an `h2`; `af-card-body` pads a card's content.
- 3b1fd76: First release: the tokens with their contrast gate, every component as plain CSS, and the console components in React on Base UI.
- 79e95d5: Add the form components (`Field`, `Input`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `FileDrop`), `Alert` and `ItemList`. `Metric` takes `href`. New classes: `af-form`, `af-choices` and `af-columns--lead`.
- 5236465: Add `PageHeader`, `Toolbar`, `Segmented` and `IconButton`. `Status` takes its own icon, `DataTable` columns take a `detail` line, and `Pager` can show the keys hint. The search of a toolbar is 320px wide.
- ebfd7e8: `af-detail` is gone: `af-split` is the one layout for content with a side panel, with `--narrow` for a 320px panel. `af-attention` is renamed `af-item-list`, the class both `Attention` and `ItemList` render. Rules that said the same thing twice are merged; nothing looks different.
- 0d0b56d: Add `BarChart`, `Legend`, `Sparkline`, `Attention`, `SecretField` and `PanelRow`. `Metric` takes `tone` and `spark`; `DataTable` takes `bare`. New classes: `af-stack`, `af-detail--wide`, and legend swatches by `data-tone`.
- fa33be4: Add `SettingsShell`, the `Menu` parts and `Identity`. `SecretDialog` opens with the focus on Copy key. New classes: `af-identity`, `af-strong`, `af-menu-item--danger` and `af-kv--wide`.
- 868d0f5: Add `Tooltip`; `Button` takes `focusableWhenDisabled`. New classes: `af-tooltip-popup` and `af-narrow`.
- fed62c6: Add `Checklist`, `EmailPreview` with `Device`, and the template editor (`TemplateEditor`, `EditorRow`, `EditorBlock`, `EmailMeta`, `ChangeNote`, `AuthorShare`). `PanelRow` no longer needs a value. New class: `af-change-actions`.

### Patch Changes

- Updated dependencies [c4e706b]
- Updated dependencies [e4affa9]
- Updated dependencies [3b1fd76]
- Updated dependencies [79e95d5]
- Updated dependencies [5236465]
- Updated dependencies [ebfd7e8]
- Updated dependencies [0d0b56d]
- Updated dependencies [fa33be4]
- Updated dependencies [868d0f5]
- Updated dependencies [fed62c6]
  - @afluem/ui@0.1.0

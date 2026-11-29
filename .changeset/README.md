# Changesets

A change to a published package (`@afluem/tokens`, `@afluem/ui`,
`@afluem/react`) comes with a changeset: a short file here that names the
packages, the kind of bump and one sentence for the changelog.

```sh
just changeset   # write one
just version     # turn the pending ones into versions and CHANGELOG.md entries
```

`@afluem/ui` and `@afluem/react` always share a version. The release itself
is the `release` workflow; `.github/CONTRIBUTING.md` has the steps.

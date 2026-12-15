# Locked Charts Native consumer

This fixture preserves the dependency graph used by the tested standalone app:
Angular 22.3.0, Angular Native 0.34.0, Expo 58.1.2, React Native 0.88.2,
React 19.3.1, Charts Native beta.26, Neural Native beta.24 and Core 0.3.2.

The API verifier copies it into a disposable directory and runs strict `npm ci`
before compiling every skill example. It does not resolve a new Expo host or
optional web peer graph on every CI run. All packages come from the public npm
registry; there are no source links or patched installed files.

Refresh both manifests deliberately when changing the reviewed library or SDK
baseline, then repeat the clean consumer and native acceptance checks. The
`--tarball` verifier option installs a complete candidate archive while keeping
the fixture's SDK graph. This compiler fixture is separate from native UI tests.

# Versions, maintenance and optional MCP

This skill release is 0.1.18 and its verified package baseline is `@neural-ui/native@0.1.0-beta.26`, Angular Native 0.34.0 and Angular 22.2.2. Beta APIs can change before 1.0. The installed package and lockfile are the contract for an existing application.

Choose the Native catalog explicitly. If the installed version differs from the catalog, inspect the application’s installed declarations and matching release notes. Never substitute a browser component for a native control.

Use an explicitly selected Native call:

```json
{"library":"native","version":"0.1.0-beta.26","entrypoint":"@neural-ui/native/input","symbol":"NeuInputComponent"}
```

This is an input for `get_api`. `list_components`, `search_documentation`, `get_example` and `validate_usage` use the same `library`/`version` fields. Native example IDs are forms, collections, navigation, overlays, theme, haptics, section-list, breadcrumb, pagination, detail-list, command-palette, table, scheduler, kanban, dashboard-grid. Resources use `neural-native://docs/` or `neural-native://examples/`; Web resources retain `neural-ui://`.

The server is local stdio and read-only. It does not install dependencies, inspect user files, execute supplied code, modify projects or certify a build. The skill also works without MCP using its packaged references.

For maintainers, update the exact dependency and reviewed source/integrity record, regenerate the declaration-derived API, review removed/changed bindings and token defaults, adapt examples and rerun compilation, browser and MCP consumer tests. Do not silently serve another version under the existing baseline. Keep native device validation separate from Web preview results.

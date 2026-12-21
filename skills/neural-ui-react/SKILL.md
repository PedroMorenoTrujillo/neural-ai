---
name: neural-ui-react
description: Build, review and debug React 19 interfaces using @neural-ui/react, its TSX props, forms, overlays, tables, design tokens and SSR. Use for Neural UI React components. Use neural-ui for Angular and neural-charts-web for @neural-charts/react.
license: MIT
metadata:
  author: PedroMorenoTrujillo
  version: "0.1.1"
  library-version: "1.0.3"
---

# Neural UI React

Check the installed package and React peer versions first. These examples target `@neural-ui/react@1.0.3` with React and React DOM 19. If a consumer uses a different release, confirm its declarations before adapting the examples. Preserve the project's package manager and existing theme.

1. Load `@neural-ui/react/styles.css` once in the application entry. Do not copy internal CSS or import from `dist`.
2. Find the component in the [public entrypoints](references/components.md). Open just its linked reference. Follow the component subpath for the exact prop names, event signatures and required fields. Each variant is a separate valid shape.
3. For callbacks, data types and hooks check the [supporting declarations](references/types.md). Prefer named imports. Do not translate Angular input names or event bindings literally.
4. Keep a single owner for each state. A text Input forwards DOM change events. Select emits a value, with a readonly string array in multiple mode. Do not mix `value` with `defaultValue` or `checked` with `defaultChecked`.
5. Render a real label, expose validation errors and keep keyboard focus visible. Test Tab, Escape, activation, dismissal and focus return. Check narrow viewports and both themes. Run the consumer's TypeScript build and interaction tests.

## Examples

- [Forms and accessible labels](examples/forms.tsx)
- [Dialog and controlled state](examples/overlays.tsx)
- [Typed columns and stable row identity](examples/table.tsx)
- [Global styles and deterministic SSR](examples/theme.tsx)

For SSR, pass the same locale, time zone and initial instant to NeuralProvider on both sides. Use a client boundary where hooks or handlers require it. Keep serializable data across the boundary and create functions in the client component.

When using neural-ui-mcp, pass `library: "react"` and `version: "1.0.3"`. Use `list_components` to discover imports, `get_api` for component and type contracts, and `get_example` with an example basename. `validate_usage` checks supported imports and JSX props statically. It cannot prove event types, focus, layout or hydration. See the [integration notes](references/integration.md).

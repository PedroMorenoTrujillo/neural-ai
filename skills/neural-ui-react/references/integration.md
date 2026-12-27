# Neural UI React setup

Run `npm install @neural-ui/react` in a React 19 project with matching React DOM. Verify the package peer ranges. The component package and the React chart adapter have separate imports and version histories.

## Instalación y formularios

Carga `@neural-ui/react/styles.css` una sola vez. Para empezar consulta el [índice de componentes](components.md) y el [ejemplo de formulario](../examples/forms.tsx). En Input, `controlSize` define el tamaño visual y `staticLabel` controla la etiqueta. En Select usa `options` con `label` y `value`. Al elegir varias opciones, usa `multiple` y conserva el array que entrega `onValueChange`.

## Accessible dialogs

Use the [dialog example](../examples/overlays.tsx). Provide a meaningful title and a reachable dismiss action. Check that focus returns to the opener after Escape. Test what happens when the opener is removed.

## SSR and theming

Import styles once, including on server-rendered routes. Set locale and time zone with the [provider](../examples/theme.tsx). Avoid reading the clock independently during the server render and hydration. For custom themes inspect the package's public `token-manifest.json` and preserve contrast and focus visibility.

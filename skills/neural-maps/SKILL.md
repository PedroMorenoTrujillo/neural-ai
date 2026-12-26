---
name: neural-maps
description: Build and debug Neural Maps Core/Web 1.0.1 and adapters Angular 1.0.1, React 1.0.0, Vue 1.0.0. Use for GeoJSON, TopoJSON, projections, typed map options, selection, SSR, map events and cleanup.
license: MIT
metadata:
  author: PedroMorenoTrujillo
  version: "0.2.0"
  maps-core-version: "1.0.1"
  maps-web-version: "1.0.1"
  maps-angular-version: "1.0.1"
  maps-react-version: "1.0.0"
  maps-vue-version: "1.0.0"
---

# Neural Maps

Choose one surface before generating code. Check installed package versions, use the matching MCP library/version and retrieve its complete example. Reply in the user's language. These catalogue versions describe reviewed package contracts; normal npm installation selects the current published package.

| MCP library | Reviewed version | Uso / Use | Example |
|---|---|---|---|
| [maps-web](references/web.md) | 1.0.1 | Navegador / Browser JS and TypeScript | [map-web](examples/map-web.ts) |
| [maps-angular](references/angular.md) | 1.0.1 | Angular 22, signals | [map-angular](examples/map-angular.ts) |
| [maps-react](references/react.md) | 1.0.0 | React 19, props and hooks | [map-react](examples/map-react.tsx) |
| [maps-vue](references/vue.md) | 1.0.0 | Vue 3.5+, SFC | [map-vue](examples/map-vue.vue) |
| [maps-core](references/core.md) | 1.0.1 | Geometría sin DOM / Geometry without DOM | [map-core](examples/map-core.ts) |

Keep the dataset's source, license and attribution. Validate the result before using its value. Use public entrypoints only: Core and Web export preparation helpers; Angular, React and Vue re-export Web **types**, not its runtime functions. Use immutable options for declarative adapters, and let the component own its controller and cleanup. For a manually mounted Web map, destroy the controller when leaving the view.

Conserva el origen, la licencia y la atribución. Comprueba el resultado antes de usar su valor. Para Angular separa el estado del contenedor de los datos y eventos de la vista. En React y Vue, mantén la geometría preparada y sustituye las opciones de forma inmutable; usa la referencia o eventos del componente para acceder al controlador. No montes un segundo controlador en el mismo contenedor. Compila contra las dependencias reales de tu proyecto y comprueba la interacción en un navegador; la validación del MCP es estática, no ejecuta ni compila aplicaciones.

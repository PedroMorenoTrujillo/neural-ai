---
name: neural-maps
description: Build or troubleshoot Neural Maps (@neural-maps/core, @neural-maps/web, @neural-maps/angular, @neural-maps/react, @neural-maps/vue). Use for GeoJSON or TopoJSON preparation, projections, camera, selection, annotations, SSR and controller cleanup.
license: MIT
metadata:
  author: PedroMorenoTrujillo
  version: "0.2.1"
  maps-core-version: "1.0.1"
  maps-web-version: "1.0.3"
  maps-angular-version: "1.0.3"
  maps-react-version: "1.0.2"
  maps-vue-version: "1.0.2"
---

# Neural Maps

Choose by runtime and installed package. For an unspecified browser framework, ask which adapter the app uses before writing component code. Read only its linked reference and example. If MCP is available, select the matching library and installed version. Reply in the user's language. These catalogue versions describe reviewed package contracts; normal npm installation selects the current published package.

| MCP library | Reviewed version | Uso / Use | Example |
|---|---|---|---|
| [maps-web](references/web.md) | 1.0.3 | Navegador / Browser JS and TypeScript | [map-web](examples/map-web.ts) |
| [maps-angular](references/angular.md) | 1.0.3 | Angular 22, signals | [map-angular](examples/map-angular.ts) |
| [maps-react](references/react.md) | 1.0.2 | React 19, props and hooks | [map-react](examples/map-react.tsx) |
| [maps-vue](references/vue.md) | 1.0.2 | Vue 3.5+, SFC | [map-vue](examples/map-vue.vue) |
| [maps-core](references/core.md) | 1.0.1 | Geometría sin DOM / Geometry without DOM | [map-core](examples/map-core.ts) |

Keep the dataset's source, license and attribution. Validate the result before using its value. Use public entrypoints only: Core and Web export preparation helpers; Angular, React and Vue re-export Web **types**, not its runtime functions. Use immutable options for declarative adapters, and let the component own its controller and cleanup. For a manually mounted Web map, destroy the controller when leaving the view.

Omitting an option releases control. Compatible selection or camera state can survive a render. Use `selectedId: null` to clear selection and `resetView()` for an uncontrolled camera. Keep server and client IDs consistent. Compile with the consumer toolchain and test hydration, keyboard selection and unmount in a browser.

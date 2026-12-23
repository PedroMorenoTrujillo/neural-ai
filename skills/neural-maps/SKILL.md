---
name: neural-maps
description: Build and debug Neural Maps 1.0.0 with Web JS/TS, standalone Angular 22, or Core geometry. Use for GeoJSON, TopoJSON, projections, feature selection, map events and cleanup.
license: MIT
metadata:
  author: PedroMorenoTrujillo
  version: "0.1.0"
  maps-core-version: "1.0.0"
  maps-web-version: "1.0.0"
  maps-angular-version: "1.0.0"
---

# Neural Maps

Choose one surface before generating code. Use the matching MCP library, version 1.0.0, and example ID. Reply in the user's language. Check the installed version before copying bindings.

| Library | Uso / Use | Example |
|---|---|---|
| [maps-web](references/web.md) | Navegador / Browser JS and TypeScript | [map-web](examples/map-web.ts) |
| [maps-angular](references/angular.md) | Angular 22, signals | [map-angular](examples/map-angular.ts) |
| [maps-core](references/core.md) | Geometría sin DOM / Geometry without DOM | [map-core](examples/map-core.ts) |

Keep the dataset's source, license and attribution. Validate the result before using its value. Use the public entrypoints in the examples. Avoid assuming that a type re-export provides a runtime value. Compile against the actual consumer dependencies.

Conserva el origen, la licencia y la atribución. Comprueba el resultado antes de usar su valor. Para Angular separa el estado del contenedor de los datos y eventos de la vista. Comprueba el proyecto con el compilador de Angular.

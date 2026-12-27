# Neural Maps React 1.0.2

```sh
npm install @neural-maps/react
```

[React example / Ejemplo](../examples/map-react.tsx) · [npm · @neural-maps/react](https://www.npmjs.com/package/@neural-maps/react)

## English

Use React 19 and React DOM in the host application. npm resolves the compatible Web peer (reviewed Web 1.0.3, which installs Core). Import the `NeuralMap` component and types from React's adapter; import `prepareMap`, composition, motion and other runtime helpers from `@neural-maps/web` or its documented public subpaths. `Map` is an alias of `NeuralMap`.

- `data: PreparedMap` is required; `options?: MapOptions` is the complete options object. Keep prepared geometry stable and replace options immutably. Omission releases control. Compatible camera and selection can persist. Use `selectedId: null` to clear selection and `resetView()` for an uncontrolled camera.
- `onFeatureSelect` receives a region or undefined on clearing. Update the controlled `selectedId` if you accept the selection. `onMapReady` and `MapHandle.getController()` give the existing controller. `onDiagnostic` receives `MapDiagnostic`; `onMapEvent` receives typed map events.
- Callback props are typed. `onInsetCameraChange` receives `{id, camera}` and `onColorLegendPageChange` receives `{context, page}`. Returning false from either cluster callback cancels its default action. An annotation is selectable only when interactive and a callback is provided.
- The adapter renders static SVG on the server and owns the client controller. It destroys the controller on unmount. It does not need a second `createMap` call. For independent React roots rendered separately on the same page, give each root a distinct `identifierPrefix` and reuse that prefix when hydrating. Use client components when your framework requires them for lifecycle and state.

Pass GeoJSON with stable feature IDs to `prepareMap`; for TopoJSON set `objectName` alongside source attribution. Check `status` before reading `value`.

[Integration guide](https://maps.neuralui.org/docs/integracion?integration=react&lang=en) · [Component API](https://maps.neuralui.org/docs/api?integration=react&lang=en#MapProps)

## Español

Utiliza React 19 y React DOM en la aplicación. npm resuelve el peer Web compatible (Web 1.0.3 revisado, que instala Core). Importa `NeuralMap` y los tipos del adaptador React; importa `prepareMap`, composición, movimiento y demás funciones de ejecución desde `@neural-maps/web` o sus entradas públicas documentadas. `Map` es un alias de `NeuralMap`.

- El componente requiere `data: PreparedMap` y admite `options?: MapOptions`. Mantén la geometría preparada y sustituye las opciones de forma inmutable. Al omitir una opción se cede el control. La cámara y la selección compatibles pueden persistir. Usa `selectedId: null` para borrar la selección y `resetView()` para restablecer una cámara sin controlar.
- `onFeatureSelect` recibe una región o undefined al limpiar. Actualiza `selectedId` si aceptas la selección. `onMapReady` y `MapHandle.getController()` dan acceso al controlador existente. `onDiagnostic` recibe `MapDiagnostic` y `onMapEvent` los eventos tipados.
- Los callbacks son tipados: `onInsetCameraChange` recibe `{id, camera}` y `onColorLegendPageChange` recibe `{context, page}`. Devolver false desde cualquiera de los callbacks de clúster cancela la acción predeterminada. Las anotaciones solo son seleccionables si son interactivas y tienen callback.
- El adaptador genera SVG estático en el servidor y posee el controlador del cliente; lo destruye al desmontarse. No llames a un segundo `createMap`. Para raíces React independientes renderizadas por separado, asigna un `identifierPrefix` distinto a cada raíz y conserva el mismo prefijo durante la hidratación. Usa componentes de cliente si el framework los exige para el estado y ciclo de vida.

Pasa GeoJSON con identificadores estables a `prepareMap`; para TopoJSON indica `objectName` junto a la atribución de la fuente. Comprueba `status` antes de leer `value`.

[Guía de integración](https://maps.neuralui.org/docs/integracion?integration=react&lang=es) · [API del componente](https://maps.neuralui.org/docs/api?integration=react&lang=es#MapProps)

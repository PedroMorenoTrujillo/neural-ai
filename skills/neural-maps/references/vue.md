# Neural Maps Vue 1.0.2

```sh
npm install @neural-maps/vue
```

[Vue SFC example / Ejemplo](../examples/map-vue.vue) · [npm · @neural-maps/vue](https://www.npmjs.com/package/@neural-maps/vue)

## English

Use Vue 3.5 or later within Vue 3. npm resolves the compatible Web peer (reviewed Web 1.0.3, which installs Core). Import the `NeuralMap` component and map types from Vue's adapter; import `prepareMap`, composition, motion and other runtime helpers from `@neural-maps/web` or its documented public subpaths. `Map` is an alias of `NeuralMap`.

- `data: PreparedMap` is required; `options?: MapOptions` is the complete options object. Use `shallowRef` for prepared geometry and `computed` for immutable options. Omission releases control. Compatible camera and selection can persist. Use `selectedId: null` to clear selection and `resetView()` for an uncontrolled camera.
- Callbacks are **function-valued props**, for example `:on-feature-select="select"`, not Vue emitted events. `onFeatureSelect` receives a region or undefined. Accept the selection by setting `selectedId`. `:on-map-ready` receives the existing controller, and the template ref exposes `MapHandle.getController()`.
- `onInsetCameraChange` receives `{id, camera}` and `onColorLegendPageChange` receives `{context, page}`. Returning false from either cluster callback cancels its default action. Decorative annotations are not selectable; interactive annotations need a callback.
- The adapter renders static, accessible SVG on the server and owns the client controller. It retains it for updates and destroys it at unmount. For separately server-rendered Vue applications sharing a page, set a distinct `app.config.idPrefix` for each application and use the same prefix on server and client. Do not mount another Web controller inside the component.

Pass GeoJSON with stable feature IDs to `prepareMap`; for TopoJSON set `objectName` alongside source attribution. Check `status` before reading `value`.

[Integration guide](https://maps.neuralui.org/docs/integracion?integration=vue&lang=en) · [Component API](https://maps.neuralui.org/docs/api?integration=vue&lang=en#MapProps)

## Español

Utiliza Vue 3.5 o posterior dentro de Vue 3. npm resuelve el peer Web compatible (Web 1.0.3 revisado, que instala Core). Importa `NeuralMap` y los tipos del adaptador Vue; importa `prepareMap`, composición, movimiento y demás funciones de ejecución desde `@neural-maps/web` o sus entradas públicas documentadas. `Map` es un alias de `NeuralMap`.

- Se requiere `data: PreparedMap` y se admite `options?: MapOptions`. Usa `shallowRef` para la geometría preparada y `computed` para las opciones inmutables. Al omitir una opción se cede el control. La cámara y la selección compatibles pueden persistir. Usa `selectedId: null` para borrar la selección y `resetView()` para restablecer una cámara sin controlar.
- Los callbacks son **props de función**, por ejemplo `:on-feature-select="select"`, no eventos emitidos por Vue. `onFeatureSelect` recibe la región o undefined al limpiar. Acepta la selección asignando `selectedId`. `:on-map-ready` recibe el controlador existente y la referencia de plantilla expone `MapHandle.getController()`.
- `onInsetCameraChange` recibe `{id, camera}` y `onColorLegendPageChange` recibe `{context, page}`. Devolver false desde cualquiera de los callbacks de clúster cancela la acción predeterminada. Las anotaciones decorativas no son seleccionables; las interactivas requieren un callback.
- El adaptador genera SVG estático accesible en el servidor y posee el controlador del cliente. Lo conserva en las actualizaciones y lo destruye al desmontar. Para varias aplicaciones Vue independientes renderizadas por separado en una misma página, asigna a cada una un `app.config.idPrefix` distinto y usa el mismo en servidor y cliente. No montes otro controlador Web dentro del componente.

Pasa GeoJSON con identificadores estables a `prepareMap`; para TopoJSON indica `objectName` junto a la atribución de la fuente. Comprueba `status` antes de leer `value`.

[Guía de integración](https://maps.neuralui.org/docs/integracion?integration=vue&lang=es) · [API del componente](https://maps.neuralui.org/docs/api?integration=vue&lang=es#MapProps)

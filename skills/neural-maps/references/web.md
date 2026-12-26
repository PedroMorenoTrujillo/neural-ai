# Neural Maps web 1.0.1

```sh
npm install @neural-maps/web
```

[web example / Ejemplo](../examples/map-web.ts) · [npm · @neural-maps/web 1.0.1](https://www.npmjs.com/package/@neural-maps/web)

```html
<div id="districts" style="width: 100%; max-width: 640px"></div>
<output id="selection" aria-live="polite"></output>
```

## English

Use a bundler. Add the HTML below before loading the module. The example runs as JavaScript or TypeScript. npm installs the matching Core dependency. `createMap` returns a result. Subscribe to applied `selection` events, then unsubscribe and destroy the controller when the host unmounts.

Pass GeoJSON with stable feature IDs to `prepareMap`. For TopoJSON set `objectName` in the preparation options alongside `source`. Check the result status. Geographic coordinates are [longitude, latitude] in degrees. Use `equalEarth` for relative areas or `mercator` for local angles. The projection belongs to the options, not the source.

[First map](https://maps.neuralui.org/docs/integracion?lang=en&integration=javascript)

## Español

Usa un empaquetador. Añade este HTML antes de cargar el módulo. El ejemplo funciona en JavaScript y TypeScript. npm instala la dependencia Core compatible. Comprueba el resultado de `createMap`, escucha los eventos `selection` aplicados y cancela la suscripción antes de destruir el controlador.

Pasa GeoJSON con identificadores estables a `prepareMap`. Para TopoJSON indica `objectName` junto a `source` en las opciones de preparación. Comprueba el estado del resultado. Usa [longitud, latitud] en grados. Configura la proyección en las opciones. Elige `equalEarth` para comparar áreas o `mercator` para conservar ángulos locales.

[Primer mapa](https://maps.neuralui.org/docs/integracion?lang=es&integration=javascript)

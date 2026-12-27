# Neural Maps angular 1.0.3

```sh
npm install @neural-maps/angular
```

[angular example / Ejemplo](../examples/map-angular.ts) · [npm · @neural-maps/angular 1.0.3](https://www.npmjs.com/package/@neural-maps/angular)

## English

Interactive annotations become buttons with an `annotationSelect` listener or `options.onAnnotationSelect` callback. Omitted options release control. To clear a compatible retained selection pass `selectedId: null`.

Requires Angular core and common ^22.2.3. npm resolves the compatible Web peer; Web installs Core. Replace the standalone root app.ts. App owns data, options and selection. DistrictMap receives inputs and emits an ID. Bind `[data]`, `[options]` and `(featureSelect)` on `<neu-maps>`. The event can be undefined when cleared. Import `prepareMap` from Web. Angular only re-exports Web types.

Pass GeoJSON with stable feature IDs to `prepareMap`. For TopoJSON set `objectName` in the preparation options alongside `source`. Check the result status. Geographic coordinates are [longitude, latitude] in degrees. Use `equalEarth` for relative areas or `mercator` for local angles. The projection belongs to the options, not the source.

[First map](https://maps.neuralui.org/docs/integracion?lang=en&integration=angular)

## Español

Requiere core y common de Angular ^22.2.3. npm resuelve el peer Web compatible; Web instala Core. Sustituye el app.ts raíz standalone. App mantiene los datos, las opciones y la selección. DistrictMap recibe señales de entrada y emite el identificador. Enlaza `[data]`, `[options]` y `(featureSelect)` en `<neu-maps>`. Al limpiar la selección el evento puede ser undefined. Importa `prepareMap` de Web. Angular solo reexporta sus tipos.

Pasa GeoJSON con identificadores estables a `prepareMap`. Para TopoJSON indica `objectName` junto a `source` en las opciones de preparación. Comprueba el estado del resultado. Usa [longitud, latitud] en grados. Configura la proyección en las opciones. Elige `equalEarth` para comparar áreas o `mercator` para conservar ángulos locales.

[Primer mapa](https://maps.neuralui.org/docs/integracion?lang=es&integration=angular)

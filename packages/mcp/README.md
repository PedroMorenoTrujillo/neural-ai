# neural-ui-mcp

[Español](#instalar-desde-npm) · [English](#english)

Servidor MCP local, de solo lectura, para Neural UI Angular, React y Vue, Angular Native, React Native, Neural Charts Web y Native y Neural Maps. Ofrece contratos públicos, documentación, ejemplos y validación estática. La versión **0.12.0** incluye Neural Native 0.1.0-beta.26 y el catálogo de Charts Native 0.1.0-beta.27, con la familia Stellar. El catálogo Web de Neural UI usa Core 2.6.1. Los catálogos Native y Charts Native usan Angular Native 0.34.0. Licencia MIT. Requiere Node **22.22.3 o posterior**.

El servidor funciona sin backend ni conexión de red durante la ejecución. La descarga de dependencias sí usa npm. El cliente de IA que elijas mantiene sus propias condiciones de uso.

## Instalar desde npm

Los comandos instalan la versión publicada vigente. Para los nuevos catálogos Maps se requiere MCP 0.11.0 o posterior. / Commands install the current npm release; the new Maps catalogues require MCP 0.11.0 or later.

Puedes iniciar el servidor desde npm con este comando.

```sh
npx --yes neural-ui-mcp
```

El proceso espera mensajes MCP en stdin. Para instalarlo como dependencia de tu proyecto usa `npm install --save-dev neural-ui-mcp`. La instalación, el binario y el arranque con npx se comprueban con un cliente MCP real. [Publicaciones y artefactos verificados](https://github.com/PedroMorenoTrujillo/neural-ai/releases).

## Instalar el tarball verificado

Desde una copia del repositorio [Neural AI](https://github.com/PedroMorenoTrujillo/neural-ai):

```sh
npm ci
npm ci --prefix packages/mcp
npm run verify:mcp
npm install --prefix /ruta/absoluta/neural-mcp-local ./dist/mcp/neural-ui-mcp-$(node -p "require('./packages/mcp/package.json').version").tgz
```

El último comando instala el paquete local preparado por las pruebas. Comprueba su SHA-256 con `dist/mcp/SHA256SUMS`. También puedes ejecutar directamente `node /ruta/absoluta/neural-ai/packages/mcp/dist/cli.js` después de compilarlo. El proceso espera a un cliente en stdin.

## Conectar Codex y Claude Code

Usa un Node compatible disponible para el cliente.

Para usar directamente la versión publicada:

```sh
codex mcp add neural-ui -- npx --yes neural-ui-mcp
claude mcp add --transport stdio neural-ui -- npx --yes neural-ui-mcp
```

Para una instalación local del tarball:

```sh
codex mcp add neural-ui -- node /ruta/absoluta/neural-mcp-local/node_modules/neural-ui-mcp/dist/cli.js
claude mcp add --transport stdio neural-ui -- node /ruta/absoluta/neural-mcp-local/node_modules/neural-ui-mcp/dist/cli.js
```

Alternativa en `~/.codex/config.toml`:

```toml
[mcp_servers.neural-ui]
command = "node"
args = ["/ruta/absoluta/neural-mcp-local/node_modules/neural-ui-mcp/dist/cli.js"]
```

Configuración JSON para clientes que usan `mcpServers`:

```json
{
  "mcpServers": {
    "neural-ui": {
      "command": "node",
      "args": ["/ruta/absoluta/neural-mcp-local/node_modules/neural-ui-mcp/dist/cli.js"]
    }
  }
}
```

Sintaxis contrastada con [Codex MCP](https://developers.openai.com/codex/mcp/) y [Claude Code MCP](https://code.claude.com/docs/en/mcp) el 15-10-2026. Las pruebas usan el cliente MCP real del SDK oficial; no se han ejecutado sesiones de generación con los hosts Codex o Claude Code. No se cambia automáticamente su configuración.

## Herramientas

| Herramienta | Entrada principal | Resultado |
| --- | --- | --- |
| `list_components` | `query?`, `kind?`, `offset?`, `limit?` | Selector, clase e import público; hasta 50 resultados por página |
| `get_api` | `entrypoint`, `symbol?`, `offset?`, `limit?` | Exports o contrato completo, hash y ubicación de tipos |
| `search_documentation` | `query`, `limit?` | Búsqueda local, hasta 10 fragmentos y URI de la referencia completa |
| `get_example` | `id` del ejemplo en el catálogo seleccionado | Fuente del ejemplo validado |
| `validate_usage` | `source`, `filename?`, `compact?` | Errores y advertencias estáticas; `compilationChecked: false` |
| `validate_usage_batch` | `files: [{ filename, source }]` | Resumen y diagnósticos acotados por archivo, en orden de entrada |

Sin `symbol`, `get_api` conserva el listado completo de 0.10.0 si omites `limit` y `offset`. Para ahorrar contexto, pide `limit: 25` y pasa `nextOffset` como `offset` hasta recibir `null`. Se admiten de 1 a 50 elementos por página. Enviar solo `offset` activa páginas de 25. Una consulta por símbolo exacto conserva el contrato completo. Los resultados mantienen `version` y `data` en `structuredContent` y en el texto JSON. Consume una sola representación.

Cada catálogo representa una versión concreta. Si el cliente fija otra versión, recibe un error explícito. Verifica el paquete instalado antes de actualizar el selector de versión.

En cada llamada, `version` es opcional y debe coincidir con el catálogo seleccionado. `web` sigue siendo el catálogo predeterminado.

| `library` | Paquete | Versión |
| --- | --- | --- |
| `web` | `@neural-ui/core` | 2.6.1 |
| `react` | `@neural-ui/react` | 1.1.1 |
| `vue` | `@neural-ui/vue` | 1.1.1 |
| `react-native` | `@neural-ui/react-native` | 0.1.0 |
| `native` | `@neural-ui/native` | 0.1.0-beta.26 |
| `charts-native` | `@neural-charts/native` | 0.1.0-beta.27 |
| `charts-web` | `@neural-charts/web` | 1.5.4 |
| `charts-angular` | `@neural-charts/angular` | 1.2.0 |
| `charts-react` | `@neural-charts/react` | 1.1.0 |
| `charts-vue` | `@neural-charts/vue` | 1.1.0 |
| `maps-core` | `@neural-maps/core` | 1.0.1 |
| `maps-web` | `@neural-maps/web` | 1.0.3 |
| `maps-angular` | `@neural-maps/angular` | 1.0.3 |
| `maps-react` | `@neural-maps/react` | 1.0.2 |
| `maps-vue` | `@neural-maps/vue` | 1.0.2 |

Las respuestas conservan `{ version, data }`, datos estructurados y texto JSON equivalente. Los errores de mezcla de catálogo o versión se rechazan; no hay conversión implícita. Para proyectos fijados a Core 2.0.3, conserva MCP 0.2.1 y la skill Web 0.1.1; para Core 2.0.1, conserva MCP 0.2.1 y la skill Web 0.1.0 hasta actualizar su baseline. La validación detecta imports internos, símbolos desconocidos, inputs/outputs inexistentes, inputs requeridos ausentes y propietarios de formulario en conflicto, dentro del alcance descrito abajo.

Ejemplo de argumentos para `get_api`:

```json
{"library":"native","version":"0.1.0-beta.26","entrypoint":"@neural-ui/native/input","symbol":"NeuInputComponent"}
```

El catálogo de Native incluye sus puntos de entrada, los modelos heredados de sus controles y sus propios contratos de templates. El ejemplo `section-list` muestra una lista agrupada con refresco controlado por la aplicación. `validate_usage` comprueba los imports y eventos del catálogo Native, como `pressed` en los botones.

Recursos fijos: `neural-ui://docs/references/forms`, el resto de referencias bajo `neural-ui://docs/`, y ejemplos bajo `neural-ui://examples/examples/forms` (análogamente para los otros cuatro). Usa `resources/list` para descubrir los URI exactos. La búsqueda devuelve URI completos.

Native usa el espacio separado `neural-native://docs/references/forms` y `neural-native://examples/examples/forms`. La búsqueda de una biblioteca no devuelve documentos de la otra. Todos los URI Web existentes se conservan.

## Neural Maps · Core 1.0.1 · Web / Angular 1.0.3 · React / Vue 1.0.2

La skill Neural Maps **0.2.1** y MCP **0.12.0** incluyen cinco catálogos independientes. Elige `library` con la versión instalada de tu proyecto, no solo el framework; si omites la biblioteca se mantiene Neural UI Angular. Los comandos de npm seleccionan la versión vigente. Las versiones de esta tabla son las que valida el catálogo.

Choose the Maps library and reviewed version matching your project. The default remains Neural UI Angular. Installation uses the current npm release; the table identifies the independently reviewed catalogue baseline.

| library | Versión / Version | get_example · id | Instalación / Installation | Guía / Guide |
|---|---|---|---|---|
| `maps-web` | 1.0.3 | `map-web` | `npm install @neural-maps/web` | [JS/TS](https://maps.neuralui.org/docs/integracion?integration=javascript&lang=en) |
| `maps-angular` | 1.0.3 | `map-angular` | `npm install @neural-maps/angular` | [Angular](https://maps.neuralui.org/docs/integracion?integration=angular&lang=en) |
| `maps-react` | 1.0.2 | `map-react` | `npm install @neural-maps/react` | [React](https://maps.neuralui.org/docs/integracion?integration=react&lang=en) |
| `maps-vue` | 1.0.2 | `map-vue` | `npm install @neural-maps/vue` | [Vue](https://maps.neuralui.org/docs/integracion?integration=vue&lang=en) |
| `maps-core` | 1.0.1 | `map-core` | `npm install @neural-maps/core` | [Shared API](https://maps.neuralui.org/docs/api?integration=javascript&lang=en) |

Angular requiere ^22.2.3, React 19 y Vue 3.5 o superior dentro de Vue 3. Los adaptadores usan el peer Web compatible y Web instala Core; las funciones de ejecución del motor se importan de Web, no de los adaptadores. Cada adaptador documenta `NeuralMap` y sus propios contratos; React/Vue incluyen `MapProps`, `MapHandle` y el alias `Map`.

Angular requires ^22.2.3, React 19 and Vue 3.5+. The adapters depend on a compatible Web peer; import engine runtime helpers from Web rather than the adapters, which re-export Web types. Use the adapter reference for `NeuralMap`, `MapProps`, `MapHandle` and `Map`; prepare source geometry with Web.

Argumentos de ejemplo / Sample arguments for `get_api`:

```json
{"library":"maps-react","version":"1.0.2","entrypoint":"@neural-maps/react","symbol":"MapProps"}
```

```json
{"library":"maps-vue","version":"1.0.2","entrypoint":"@neural-maps/vue","symbol":"MapHandle"}
```

Usa `get_example` con `map-react` o `map-vue` y `validate_usage` con el nombre `.tsx` o `.vue` respectivo. La validación estática comprueba props y callbacks declarados, imports del motor y rechaza cruces de adaptadores; no ejecuta ni compila aplicaciones. Use consumer TypeScript, Angular or Vue compilation and browser checks for the actual app. Resources have separate schemes `neural-maps-web://`, `neural-maps-angular://`, `neural-maps-react://`, `neural-maps-vue://`, `neural-maps-core://`.

## Neural React Native

Desde MCP 0.12.0, selecciona `react-native` para componentes TSX de React Native y Expo. `native` identifica Angular Native y `react` identifica React DOM. La aplicación móvil instala el SDK con `npm install @neural-ui/react-native`. El servidor consulta sus declaraciones empaquetadas sin cargar el renderer.

Consulta el contrato con `get_api`.

```json
{"library":"react-native","entrypoint":"@neural-ui/react-native/button","symbol":"NeuButton"}
```

La prop `label` es obligatoria. Usa `onPressed` para recibir el evento. Al consultar `NeuTokens` en la raíz o en el subpath `foundation`, el resultado incluye la tabla de 30 tokens para modo claro y oscuro. Para ver un formulario con valores controlados y `readonly`, llama a `get_example`.

```json
{"library":"react-native","id":"forms"}
```

Para cada componente, también puedes usar el último segmento de su ruta de importación como identificador de ejemplo. Prueba `number-input`, `button` o `date-input`. Con `validate_usage` o `validate_usage_batch` proporciona fuentes TSX e imports explícitos. Las expresiones dinámicas requieren verificación con TypeScript. Las comprobaciones de accesibilidad y gestos se hacen en la aplicación.

## Vue UI

Selecciona `vue` para componentes y directivas de [Neural UI Vue](https://ui.neuralui.org/vue/v1/es). Selecciona `charts-vue` para el adaptador de gráficas. Obtén el contrato con `get_api`.

```json
{"library":"vue","version":"1.1.1","entrypoint":"@neural-ui/vue","symbol":"NeuInput"}
```

Pide `get_example` con `{"library":"vue","id":"forms"}` para consultar un formulario. La validación estática admite archivos `.vue` con `<script setup lang="ts">`, importaciones con nombre, props declaradas y modelos como `v-model:value`. Para expresiones dinámicas, tipos y plantillas completas usa también `vue-tsc --noEmit` y pruebas de la aplicación.

## Validar varios archivos en una llamada

Usa `validate_usage_batch` para comprobar entre 1 y 16 fuentes de una misma biblioteca y versión. Envía el código como texto; este servidor no abre archivos. `filename` es un nombre base con extensión `.ts`, `.tsx` o `.vue`. Se admiten hasta 64 KiB UTF-8 por fuente y 256 KiB por lote.

```json
{"library":"web","version":"2.6.1","files":[{"filename":"save.ts","source":"import { NeuButtonComponent } from '@neural-ui/core/button';"},{"filename":"other.ts","source":"import { NeuGone } from '@neural-ui/core/button';"}]}
```

El lote conserva los totales y el estado de cada archivo (`valid`, `invalid` o `not-analyzed`). Devuelve hasta cinco errores y cinco avisos por archivo, con un máximo de 240 caracteres cada uno. En `validate_usage` activa ese resumen con `compact: true` para obtener `errorCount` y `warningCount`. Sin esa opción recibes todos los diagnósticos. Si los mensajes serializados superan 256 KiB se devuelve un error explícito. Divide la entrada o pide el resumen. Revisa `templatesChecked` y compila en la aplicación. No envíes secretos.

## Neural Charts Native

Usa `library: "charts-native"` y `version: "0.1.0-beta.27"`. Puedes consultar `@neural-charts/native`, `@neural-charts/native/plan` y `@neural-charts/native/interaction`.

- `get_api` consulta componentes y tipos como `NativeDataChart`, `NativeChartNavigator` y `NativeChartOptions`.
- `get_example` admite `line`, `navigator`, `customization`, `heatmap`, `panels` y `drilldown`.
- `search_documentation` devuelve recursos bajo `neural-charts-native://docs/`.

La skill está en `skills/neural-charts-native` dentro del [repositorio de Neural AI](https://github.com/PedroMorenoTrujillo/neural-ai). Consulta la [documentación pública](https://charts-native.neuralui.org/) para ver la integración y las demos.

## Neural Charts en el navegador

- `charts-web` documenta el renderer directo. Consulta `createChart` con `get_api` en `@neural-charts/web` o abre el ejemplo `line-web`.
- `charts-angular` documenta componentes como `NeuralChart` y sus bindings. El ejemplo `line-angular` muestra una actualización controlada por estado.
- `react` cubre componentes de interfaz de `@neural-ui/react`. Prueba `get_example` con `forms`, `table`, `overlays` o `theme`. La validación estática de TSX complementa la compilación con TypeScript.
- `charts-react` documenta `Chart`, `ChartProps` y `ChartHandle`. `line-react` usa la leyenda controlada y `validate_usage` admite un nombre de archivo `.tsx`. Las props y sus tipos se comprueban con el compilador de la aplicación.
- `charts-vue` documenta `Chart`, `ChartProps` y `ChartHandle`. `line-vue` usa una leyenda controlada en TypeScript. Comprueba los archivos `.vue` con el compilador de la aplicación.

Los tres ejemplos también se distribuyen con la skill Neural Charts Web en [GitHub Releases](https://github.com/PedroMorenoTrujillo/neural-ai/releases).

## Límites y seguridad

- Solo texto y recursos empaquetados. No lee proyectos, `.env`, rutas o URL suministradas; no importa ni ejecuta código enviado. No abre puertos, solicita roots, hace sampling ni escribe archivos durante la ejecución.
- Esquemas estrictos, límites de longitud, paginación y límite de elementos. Fuente máxima: 64 KiB UTF-8. El cliente debe limitar también el tamaño de los mensajes de transporte: el esquema se aplica después de decodificar JSON.
- Analiza sintaxis, imports e inline templates. No resuelve tipos de expresiones, herencia, scopes de componentes, NgModules ni templates externos/computados. Puede producir falsos positivos con directivas personalizadas. `valid: true` significa que no detectó errores dentro de ese alcance; ejecuta siempre el compilador y las pruebas Angular.
- Las referencias Web de migración mencionan v1 solo como contexto histórico. Native usa un catálogo separado y requiere selección explícita. El servidor no prueba comportamiento en iOS/Android ni garantiza accesibilidad por validar código estático.
- stdout contiene solo mensajes del protocolo. Diagnósticos genéricos en stderr; no registra el código recibido. SHA-256 detecta corrupción accidental del catálogo; no sustituye la autenticidad del paquete.
- Transporte stdio mediante SDK oficial TypeScript v2 **2.3.1**, compatible con MCP **2026-07-28** y clientes legacy **2025-11-25**. Sin transporte HTTP.

## English

Use `react-native` for Expo TSX, `native` for Angular Native and `react` for React DOM. Install the mobile SDK with `npm install @neural-ui/react-native`. Ask for example `forms` or the public subpath slug of any of the 73 components.

Neural UI MCP provides local, read-only API references, documentation search, examples and static validation for Angular, React, Vue, Angular Native, React Native, Neural Charts Web, Charts Native and Neural Maps. For Vue components choose `library: "vue"` at `1.1.1`. For the chart adapter choose `charts-vue`. The Vue catalogue indexes named exports from `@neural-ui/vue`. Use `get_example` with `forms` or `overlays`, then validate the SFC with `vue-tsc` in your application.

Calls without pagination still return all exports. For a smaller response pass `limit: 25` and follow `nextOffset` until null. An exact symbol returns its full contract. Single-source validation keeps full diagnostics by default and rejects reports over 256 KiB with a recovery message. Pass `compact: true` for the same bounded counts and message samples used in batch mode. Keep secrets out of source text. Run the project compiler and tests separately.

For React UI components use `library: "react"` with `version: "1.1.1"`. Use `charts-react` for charts. For example, call `get_api` with the following arguments.

```json
{"library":"react","version":"1.1.1","entrypoint":"@neural-ui/react","symbol":"Dialog"}
```

Neural UI MCP is a local, read-only stdio server for the published Neural UI, Angular Native, React Native, Neural Charts and Neural Maps APIs. Use Node.js **22.22.3 or later**. Install from npm or let your MCP client launch the current npm release:

```sh
npx --yes neural-ui-mcp
codex mcp add neural-ui -- npx --yes neural-ui-mcp
claude mcp add --transport stdio neural-ui -- npx --yes neural-ui-mcp
```

Select the `library` and version listed in the [compatibility table](#herramientas). Use `list_components` for discovery, `get_api` for typed API details and `search_documentation` to find reference sections. Use `get_example` for verified examples, `validate_usage` for individual snippets and `validate_usage_batch` for multiple files.

```json
{"library":"web","version":"2.6.1","entrypoint":"@neural-ui/core/button","symbol":"NeuButtonComponent"}
```

The server answers from the packaged catalogues. It runs locally and parses the source text supplied in requests. It does not open project files or execute code; an MCP host manages its own model access and data handling. See [the configuration guide](https://developers.openai.com/codex/mcp/), the [catalogue versions](#herramientas), the [batch example](#validar-varios-archivos-en-una-llamada) and the [release archives](https://github.com/PedroMorenoTrujillo/neural-ai/releases).

## Mantenimiento
Los catálogos se construyen a partir de los snapshots de API en `evidence/`, las referencias de cada skill y `shared/usage-validator.mjs`. `npm run verify:charts-web` verifica las declaraciones de los paquetes de Charts Web, compila sus ejemplos y los prueba en Chromium. `npm run verify:maps` comprueba declaraciones y exports de ejecución, compila ejemplos Maps y verifica SSR. `npm run verify:mcp` comprueba los catálogos empaquetados y los hashes.

Arquitectura, pruebas y publicación: [docs/mcp.md](https://github.com/PedroMorenoTrujillo/neural-ai/blob/main/docs/mcp.md).

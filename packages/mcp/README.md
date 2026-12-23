# neural-ui-mcp

[Español](#instalar-desde-npm) · [English](#english)

Servidor MCP local, de solo lectura, para Neural UI Angular, React y Vue, Neural Native, Neural Charts Web y Native y Neural Maps. Ofrece contratos públicos, documentación, ejemplos y validación estática. La versión **0.9.0** incluye Neural Native 0.1.0-beta.24 y el catálogo de Charts Native 0.1.0-beta.26, con la familia Stellar. El catálogo Web de Neural UI usa Core 2.5.9. Los catálogos Native y Charts Native usan Angular Native 0.34.0. Licencia MIT. Requiere Node **22.22.3 o posterior**.

El servidor funciona sin backend ni conexión de red durante la ejecución. La descarga de dependencias sí usa npm. El cliente de IA que elijas mantiene sus propias condiciones de uso.

## Instalar desde npm

Los comandos de npm requieren que 0.9.0 esté publicada. / npm commands require the 0.9.0 release.

Puedes iniciar el servidor desde npm con este comando.

```sh
npx --yes neural-ui-mcp@0.9.0
```

El proceso espera mensajes MCP en stdin. Para instalarlo como dependencia de tu proyecto usa `npm install --save-dev --save-exact neural-ui-mcp@0.9.0`. La instalación, el binario y el arranque con npx se comprueban con un cliente MCP real. [Publicaciones y artefactos verificados](https://github.com/PedroMorenoTrujillo/neural-ai/releases).

## Instalar el tarball verificado

Desde una copia del repositorio [Neural AI](https://github.com/PedroMorenoTrujillo/neural-ai):

```sh
npm ci
npm ci --prefix packages/mcp
npm run verify:mcp
npm install --prefix /ruta/absoluta/neural-mcp-local ./dist/mcp/neural-ui-mcp-0.9.0.tgz
```

El último comando instala el paquete local preparado por las pruebas. Comprueba su SHA-256 con `dist/mcp/SHA256SUMS`. También puedes ejecutar directamente `node /ruta/absoluta/neural-ai/packages/mcp/dist/cli.js` después de compilarlo. El proceso espera a un cliente en stdin.

## Conectar Codex y Claude Code

Usa un Node compatible disponible para el cliente.

Para usar directamente la versión publicada:

```sh
codex mcp add neural-ui -- npx --yes neural-ui-mcp@0.9.0
claude mcp add --transport stdio neural-ui -- npx --yes neural-ui-mcp@0.9.0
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
| `get_api` | `entrypoint`, `symbol?` | Exports o contrato completo, hash y ubicación de tipos |
| `search_documentation` | `query`, `limit?` | Búsqueda local, hasta 10 fragmentos y URI de la referencia completa |
| `get_example` | `id` del ejemplo en el catálogo seleccionado | Fuente del ejemplo validado |
| `validate_usage` | `source`, `filename?` | Errores y advertencias estáticas; `compilationChecked: false` |
| `validate_usage_batch` | `files: [{ filename, source }]` | Resumen y diagnósticos acotados por archivo, en orden de entrada |

En cada llamada, `version` es opcional y debe coincidir con el catálogo seleccionado. `web` sigue siendo el catálogo predeterminado.

| `library` | Paquete | Versión |
| --- | --- | --- |
| `web` | `@neural-ui/core` | 2.5.9 |
| `react` | `@neural-ui/react` | 1.0.3 |
| `vue` | `@neural-ui/vue` | 1.0.0 |
| `native` | `@neural-ui/native` | 0.1.0-beta.24 |
| `charts-native` | `@neural-charts/native` | 0.1.0-beta.26 |
| `charts-web` | `@neural-charts/web` | 1.5.1 |
| `charts-angular` | `@neural-charts/angular` | 1.2.0 |
| `charts-react` | `@neural-charts/react` | 1.1.0 |
| `charts-vue` | `@neural-charts/vue` | 1.1.0 |

Las respuestas conservan `{ version, data }`, datos estructurados y texto JSON equivalente. Los errores de mezcla de catálogo o versión se rechazan; no hay conversión implícita. Para proyectos fijados a Core 2.0.3, conserva MCP 0.2.1 y la skill Web 0.1.1; para Core 2.0.1, conserva MCP 0.2.1 y la skill Web 0.1.0 hasta actualizar su baseline. La validación detecta imports internos, símbolos desconocidos, inputs/outputs inexistentes, inputs requeridos ausentes y propietarios de formulario en conflicto, dentro del alcance descrito abajo.

Ejemplo de argumentos para `get_api`:

```json
{"library":"native","version":"0.1.0-beta.24","entrypoint":"@neural-ui/native/input","symbol":"NeuInputComponent"}
```

El catálogo de Native incluye sus puntos de entrada, los modelos heredados de sus controles y sus propios contratos de templates. El ejemplo `section-list` muestra una lista agrupada con refresco controlado por la aplicación. `validate_usage` comprueba los imports y eventos del catálogo Native, como `pressed` en los botones.

Recursos fijos: `neural-ui://docs/references/forms`, el resto de referencias bajo `neural-ui://docs/`, y ejemplos bajo `neural-ui://examples/examples/forms` (análogamente para los otros cuatro). Usa `resources/list` para descubrir los URI exactos. La búsqueda devuelve URI completos.

Native usa el espacio separado `neural-native://docs/references/forms` y `neural-native://examples/examples/forms`. La búsqueda de una biblioteca no devuelve documentos de la otra. Todos los URI Web existentes se conservan.

## Neural Maps 1.0.0

En MCP 0.9.0 selecciona la integración con `library` y usa `version: "1.0.0"`. Si omites la biblioteca se mantiene Neural UI Angular. Instala en tu proyecto las dependencias de la fila elegida. Consulta el [primer mapa en español](https://maps.neuralui.org/docs/primer-mapa?lang=es&integration=javascript).

In MCP 0.9.0 choose a Maps library explicitly and set `version: "1.0.0"`. The default remains Neural UI Angular. Install the matching dependencies in your project. See the [Angular quickstart in English](https://maps.neuralui.org/docs/primer-mapa?lang=en&integration=angular).

| library | get_example · id | Instalación / Installation |
|---|---|---|
| `maps-web` | `map-web` | `npm i -E @neural-maps/web@1.0.0` |
| `maps-angular` | `map-angular` | `npm i -E @neural-maps/angular@1.0.0 @neural-maps/web@1.0.0` (Angular ^22.2.3) |
| `maps-core` | `map-core` | `npm i -E @neural-maps/core@1.0.0` |

Argumentos de ejemplo / Sample arguments for `get_api`

```json
{"library":"maps-web","version":"1.0.0","entrypoint":"@neural-maps/web","symbol":"createMap"}
```

## Vue UI

Selecciona `vue` para componentes y directivas de [Neural UI Vue](https://ui.neuralui.org/vue/v1/es). Selecciona `charts-vue` para el adaptador de gráficas. Obtén el contrato con `get_api`.

```json
{"library":"vue","version":"1.0.0","entrypoint":"@neural-ui/vue","symbol":"NeuInput"}
```

Pide `get_example` con `{"library":"vue","id":"forms"}` para consultar un formulario. La validación estática admite archivos `.vue` con `<script setup lang="ts">`, importaciones con nombre, props declaradas y modelos como `v-model:value`. Para expresiones dinámicas, tipos y plantillas completas usa también `vue-tsc --noEmit` y pruebas de la aplicación.

## Validar varios archivos en una llamada

Usa `validate_usage_batch` para comprobar entre 1 y 16 fuentes de una misma biblioteca y versión. Envía el código como texto; este servidor no abre archivos. `filename` es un nombre base con extensión `.ts`, `.tsx` o `.vue`. Se admiten hasta 64 KiB UTF-8 por fuente y 256 KiB por lote.

```json
{"library":"web","version":"2.5.9","files":[{"filename":"save.ts","source":"import { NeuButtonComponent } from '@neural-ui/core/button';"},{"filename":"other.ts","source":"import { NeuGone } from '@neural-ui/core/button';"}]}
```

El resultado incluye los totales y el estado de cada archivo (`valid`, `invalid` o `not-analyzed`). Se devuelven hasta cinco errores y cinco avisos por archivo, acotados a 240 caracteres cada uno, junto al recuento completo. Usa `validate_usage` para ver el detalle de un archivo. Como en la validación individual, esto no comprueba la compilación ni sustituye las pruebas.

## Neural Charts Native

Usa `library: "charts-native"` y `version: "0.1.0-beta.26"`. Puedes consultar `@neural-charts/native`, `@neural-charts/native/plan` y `@neural-charts/native/interaction`.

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

Neural UI MCP provides local, read-only API references, documentation search, examples and static validation for Angular, React, Vue, Neural Native, Neural Charts Web, Charts Native and Neural Maps. For Vue components choose `library: "vue"` at `1.0.0`. For the chart adapter choose `charts-vue`. The Vue catalogue indexes named exports from `@neural-ui/vue`. Use `get_example` with `forms` or `overlays`, then validate the SFC with `vue-tsc` in your application.

For React UI components use `library: "react"` with `version: "1.0.3"`. Use `charts-react` for charts. For example, call `get_api` with the following arguments.

```json
{"library":"react","version":"1.0.3","entrypoint":"@neural-ui/react","symbol":"Dialog"}
```

Neural UI MCP is a local, read-only stdio server for the published Neural UI, Neural Native, Neural Charts and Neural Maps APIs. Use Node.js **22.22.3 or later**. Install from npm or let your MCP client launch the pinned package:

```sh
npx --yes neural-ui-mcp@0.9.0
codex mcp add neural-ui -- npx --yes neural-ui-mcp@0.9.0
claude mcp add --transport stdio neural-ui -- npx --yes neural-ui-mcp@0.9.0
```

Select the `library` and version listed in the [compatibility table](#herramientas). Use `list_components` for discovery, `get_api` for typed API details and `search_documentation` to find reference sections. Use `get_example` for verified examples, `validate_usage` for individual snippets and `validate_usage_batch` for multiple files.

```json
{"library":"web","version":"2.5.9","entrypoint":"@neural-ui/core/button","symbol":"NeuButtonComponent"}
```

The server answers from the packaged catalogues. It runs locally and reads files you pass as request data; an MCP host manages its own model access and data handling. See [the configuration guide](https://developers.openai.com/codex/mcp/), the [catalogue versions](#herramientas), the [batch example](#validar-varios-archivos-en-una-llamada) and the [release archives](https://github.com/PedroMorenoTrujillo/neural-ai/releases).

## Mantenimiento
Los catálogos se construyen a partir de los snapshots de API en `evidence/`, las referencias de cada skill y `shared/usage-validator.mjs`. `npm run verify:charts-web` verifica las declaraciones de los paquetes de Charts Web, compila sus ejemplos y los prueba en Chromium. `npm run verify:mcp` comprueba los catálogos empaquetados y los hashes.

Arquitectura, pruebas y publicación: [docs/mcp.md](https://github.com/PedroMorenoTrujillo/neural-ai/blob/main/docs/mcp.md).

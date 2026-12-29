# MCP local de Neural AI

## MCP 0.12.0

El catálogo React Native incluye 73 componentes, 77 puntos de entrada, 30 tokens tipados y 76 ejemplos TSX. Usa `library: "react-native"`. Consulta el [inventario de los 15 catálogos](../packages/mcp/README.md#herramientas).

## Historial de 0.11.0

El comando `npx --yes neural-ui-mcp` instala la versión publicada en npm. La [release verificada](https://github.com/PedroMorenoTrujillo/neural-ai/releases/tag/mcp-v0.11.0) conserva el tarball y el manifiesto. Su SHA-256 es `3709dd418c7189e2c7a427f6e072fcd6e663242ba998981b57e17aac38f4dfae`. Los catálogos corresponden a Neural UI Core 2.6.0, Neural UI React 1.1.0, Neural UI Vue 1.1.0, Neural Native 0.1.0-beta.24, Charts Native 0.1.0-beta.26, Charts Web 1.5.3, Charts Angular 1.2.0, Charts React y Vue 1.1.0, Maps Core 1.0.1, Web/Angular 1.0.3 y React/Vue 1.0.2. Selecciona `maps-react` o `maps-vue` para los adaptadores de mapas; sus ejemplos son `map-react` y `map-vue`, con validación estática de props, callbacks e imports del motor. El transporte sigue siendo stdio local y no ejecuta código de las peticiones. Consulta la [guía de instalación y selección de catálogo](../packages/mcp/README.md).

En Vue, usa `library: "vue"` para los componentes de `@neural-ui/vue` y `library: "charts-vue"` para el adaptador de gráficas. Consulta `get_example` con `id: "forms"`, envía el contenido a `validate_usage` como `Form.vue` y compílalo con `vue-tsc`. El análisis estático comprueba las importaciones, las propiedades obligatorias y la correspondencia entre los modelos y los eventos declarados. Los enlaces dinámicos requieren una comprobación en la aplicación.

En Web, `get_api` devuelve todas las sobrecargas de `emptyDateValue` en la misma declaración. Consulta `@neural-ui/core/date-input` con ese símbolo para elegir el valor inicial de cada modo. Las firmas de selección y menús usan los nombres públicos de los tipos.

## Contrato de las seis herramientas

Todas admiten `library` (por defecto `web`) y `version` opcionales. La versión debe coincidir con el [catálogo del paquete](../packages/mcp/README.md#herramientas). Consulta `tools/list` para obtener los esquemas exactos y sus ejemplos. Lee solo una representación de la respuesta, el objeto `structuredContent` o el texto JSON equivalente.

| Herramienta | Parámetros y comportamiento |
| --- | --- |
| `list_components` | `query` opcional de hasta 200 caracteres y `kind` entre `all`, `component` y `directive`. El valor inicial de `offset` es 0 y el de `limit` es 25. Suma el número de elementos recibidos a `offset` hasta alcanzar `total`. |
| `get_api` | Usa el import público exacto en `entrypoint` y, opcionalmente, el nombre exacto en `symbol`, ambos de hasta 160 caracteres. Sin símbolo ni paginación devuelve todos los exports. Para paginar, solicita `limit` y usa `nextOffset` como `offset` hasta que sea `null`. Con solo `offset` devuelve páginas de 25. Un símbolo exacto devuelve su contrato completo. |
| `search_documentation` | `query` de 1 a 200 caracteres y `limit` de 1 a 10, por defecto 5. Abre el URI resultante con `resources/read`. |
| `get_example` | Usa el `id` del ejemplo del catálogo elegido. Por ejemplo, `{"library":"vue","id":"forms"}` para Vue UI o `{"library":"maps-vue","id":"map-vue"}` para Maps. |
| `validate_usage` | Envía `source` y un nombre base `filename` con extensión .ts, .tsx o .vue. El nombre predeterminado es `example.ts`. Los diagnósticos son completos por defecto. Si superan 256 KiB, divide el código o activa `compact: true`. |
| `validate_usage_batch` | Envía `files` con 1 a 16 objetos que incluyan `filename` y `source` para una sola biblioteca y versión. Hasta 256 KiB de código en total. Devuelve resultados resumidos en orden. |

Ambas herramientas de paginación admiten `offset` entre 0 y 10 000 y `limit` entre 1 y 50. Cada fuente está limitada a 64 KiB UTF-8. Los resúmenes conservan los recuentos y hasta cinco errores y cinco avisos por archivo, de hasta 240 caracteres cada uno. Comprueba `templatesChecked` cuando corresponda. `compilationChecked: false` indica que debes ejecutar el compilador y las pruebas del proyecto. Envía únicamente ejemplos sin secretos.

## Historial de versiones

MCP 0.5.0 incorporó Charts Vue 1.0.0 mediante el catálogo `charts-vue`.

MCP 0.4.0 añade Charts Web 1.2.2, Angular 1.1.1 y React 1.0.0 con catálogos independientes. Consulta la [guía de instalación y selección de catálogo](../packages/mcp/README.md).

MCP 0.3.0 incorpora **@neural-charts/native 0.1.0-beta.3** bajo `library: "charts-native"`. La verificación deriva su catálogo de las declaraciones de npm y compila los ejemplos de la skill con plantillas Angular estrictas. [Instalación y herramientas](../packages/mcp/README.md)

MCP 0.2.6 actualizó Native a **@neural-ui/native 0.1.0-beta.7**, alineada con Angular Native **0.22.2**, y mantuvo Web Core **2.0.4**. Para aplicaciones que mantengan Native beta.5, utiliza MCP 0.2.4. Para beta.2, usa MCP 0.2.2.

La [automatización de releases](automatic-releases.md) prepara cambios para revisión y solo publica después de superar la verificación de un push del propietario a `main`. Crea etiquetas independientes para las skills y el MCP y despacha `.github/workflows/publish-mcp.yml` sobre el tag inmutable `mcp-vVERSION`. El flujo verifica ambos catálogos, ejemplos, cliente MCP, seguridad e integridad del tarball antes de publicar mediante npm OIDC. El publicador de confianza vincula `PedroMorenoTrujillo/neural-ai` con `publish-mcp.yml`, sin environment y con permiso de publicación. No utiliza un token persistente.

El commit del tag debe estar incluido en `main`. Solo el propietario puede iniciar o reintentar directamente una publicación. El bot de automatización necesita además un run padre verificado: mismo repositorio, commit y workflow, push del propietario a `main` y resultado satisfactorio. Un PR externo o un fork puede aportar código, pero no publicar el paquete. Conceder permisos de escritura al repositorio permite modificar workflows y sigue siendo una decisión independiente del mantenedor.

`main` exige PR, el check `verify` actualizado y una revisión de CODEOWNERS. Los administradores conservan su excepción para que el único mantenedor pueda gestionar sus propios cambios. Abrir un PR no concede permisos de escritura.

## Registro anterior: 0.2.2

MCP 0.2.2 actualiza el catálogo Web a **@neural-ui/core 2.0.4** y conserva Native **0.1.0-beta.2**. Mantiene las cinco herramientas, los recursos y la selección explícita de biblioteca. Las llamadas que indiquen Web 2.0.3 o 2.0.1 se rechazan; conserva respectivamente MCP 0.2.1 o 0.2.0 para esos baselines anteriores.

En esa release, la instalación usaba `neural-ui-mcp@0.2.2`. La skill Web 0.1.2 y el MCP compartían las referencias regeneradas desde el paquete distribuido; Native conservaba sus referencias verificadas. Consulta la [instalación actual](../packages/mcp/README.md) y los [resultados de verificación](verification.md).

## Registro de la publicación Web original: 0.1.0

Segunda fase de Neural AI: paquete **neural-ui-mcp 0.1.0**, MIT, [publicado gratuitamente en npm](https://www.npmjs.com/package/neural-ui-mcp) tras autorización web y 2FA del mantenedor. [Instalación y configuración de clientes](../packages/mcp/README.md). El nombre se comprobó antes de publicar; el resultado histórico está en [npm-name.json](../evidence/mcp/npm-name.json). La [verificación histórica desde el registro](../evidence/mcp/publication-0.1.0.json) confirma que sirve el tarball exacto aprobado y que funcionan la instalación limpia, el binario y npx con el cliente oficial.

## Diseño y fuentes únicas

```text
packages/mcp/
  package.json, package-lock.json, tsconfig.json
  src/catalog.ts           # búsqueda y lectura de datos fijos
  src/server.ts            # seis herramientas y recursos de solo lectura
  src/cli.ts               # stdio, cierre y diagnósticos en stderr
  README.md, LICENSE
shared/usage-validator.mjs  # compartido con scripts/validate.mjs
scripts/build-mcp.mjs       # genera data/ y dist/ dentro del paquete
scripts/verify-mcp-package.mjs
scripts/check-mcp-name.mjs
tests/mcp/                 # unidades, seguridad y cliente real stdio
evidence/mcp/              # resultados y preparación de distribución
```

El extractor existente `scripts/api.mjs` añade el tipo Angular de cada símbolo a `evidence/api.json`. El build exige que ese snapshot coincida con el paquete Core 2.6.1 instalado. Usa el mismo catálogo de entrypoints admitidos por Neural; los internos siguen excluidos. No carga el runtime de Neural ni requiere que el consumidor tenga Angular instalado para consultar documentación.

El catálogo empaquetado copia automáticamente los documentos y ejemplos de los 15 catálogos. El validador se mantiene únicamente en `shared/usage-validator.mjs`; el build lo copia sin alterar a la distribución y las pruebas verifican igualdad. El catálogo generado y los archivos compilados no se mantienen en Git. Los tipos públicos, su hash y las declaraciones se conservan en las respuestas. No se usa el README como sustituto de los contratos públicos.

Cada skill y el MCP tienen versiones y etiquetas independientes.

## Protocolo y dependencias

Se usa la línea estable v2 del [SDK TypeScript oficial](https://ts.sdk.modelcontextprotocol.io/v2/) con `@modelcontextprotocol/server@2.3.1`, `serveStdio` y `McpServer`. Compatible con la [revisión MCP 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28) y el [transporte stdio](https://ts.sdk.modelcontextprotocol.io/v2/serving/stdio.html). El SDK proporciona negociación y compatibilidad legacy; no hay una implementación artesanal del protocolo.

Dependencias de ejecución: SDK servidor, Zod para esquemas, TypeScript y compilador Angular para los dos AST del validador compartido. El compilador Angular no arranca una aplicación. El SDK cliente solo es dependencia de desarrollo de la raíz. Pins y lockfiles exactos. No se añaden servicios externos ni APIs de IA.

## Verificación reproducible

```sh
npm ci
npm ci --prefix packages/mcp
npm run verify:mcp
npm audit --prefix packages/mcp --omit=dev --audit-level=low
npm run verify
npm run test:clean-install
npm run check:links
npm run check:sources
npm run test:mcp:registry:current
```

La suite MCP comprueba:

- Igualdad con fuentes canónicas, descubrimiento por declaraciones y búsqueda determinista con fragmentos acotados.
- Sintaxis, exports inexistentes, entrypoints privados, Neural Native, bindings, alias de imports, inputs requeridos, directivas y propiedad de Signal Forms; también bindings DOM válidos para evitar falsos positivos.
- Un **cliente real del SDK oficial** lanza un proceso independiente por stdio, negocia explícitamente **2026-07-28**, lista y ejecuta las seis herramientas y lee recursos. Un segundo cliente JSON-RPC verifica compatibilidad **2025-11-25**.
- stdout inicialmente vacío y después exclusivamente JSON-RPC; no ejecución del código recibido, límites UTF-8, versión incorrecta, argumentos extra, rutas y URI no admitidos. Errores recuperables y cierre por EOF/SIGTERM.
- `npm pack`, inspección de archivos, instalación en un directorio temporal externo al repositorio y arranque desde el binario instalado. Ejecuta herramientas y recursos con red bloqueada por instrumentación de Node. El paquete falla de forma cerrada si se corrompe su catálogo.

El tarball y SHA-256 quedan en `dist/mcp/`. Los detalles del artefacto probado están en [package-verification.json](../evidence/mcp/package-verification.json). La instalación de dependencias requiere red; la ejecución del MCP no la requiere.

Resultado histórico de 0.1.0 y [CI original](https://github.com/PedroMorenoTrujillo/neural-ai/actions/runs/38813067488): **11 pruebas MCP, 11 pruebas originales, ocho escenarios Chromium y dos del consumidor limpio aprobados**; build Angular/SSR y procedencia aprobados. La [auditoría de dependencias](../evidence/mcp/security-audit.json) registra cero vulnerabilidades conocidas al comprobarla. [Evidencia remota y hashes](../evidence/mcp/ci.json). El tarball verificado en Linux está en la sección Artifacts de esa ejecución, se conserva siete días e incluye SHA256SUMS; GitHub requiere iniciar sesión para descargarlo. Su contenido tar descomprimido es idéntico al local; la compresión gzip produce un hash de archivo diferente según el runtime.

La suite Angular original vuelve a compilar los cinco ejemplos con comprobación estricta de templates y SSR y ejecuta ocho escenarios Chromium: Signal Forms, Select, tabla, navegación, overlay/foco, tokens/tema, SSR/hidratación y viewport estrecho. El consumidor Angular independiente instalado desde GitHub tiene dos pruebas adicionales. Estos escenarios verifican los ejemplos que entrega el MCP; no significan que `validate_usage` compile el código del usuario.

## Seguridad y límites

Se revisaron las recomendaciones [oficiales de seguridad MCP](https://modelcontextprotocol.io/specification/latest/basic/security_best_practices). Superficie reducida a stdio local: sin HTTP, credenciales, mutaciones, rutas arbitrarias, acceso al proyecto, roots, sampling ni ejecución de código enviado. Todos los recursos tienen URI fijos. Anotaciones de herramientas: lectura, idempotencia y mundo cerrado. Los errores del proceso no imprimen fuentes, secretos o rutas locales.

Las pruebas son controles concretos, no una auditoría externa ni una garantía general de ausencia de vulnerabilidades. El parser JSON del transporte recibe el mensaje antes del esquema: el cliente debe limitar su tamaño total. La comprobación SHA-256 detecta corrupción accidental, no un atacante que cambie a la vez catálogo y hash. No se sigue ninguna instrucción incluida en los fragmentos devueltos.

`validate_usage` es análisis estático parcial de texto: no resuelve expresiones, tipos, scopes/NgModules, herencia o templates externos/computados. No sustituye el compilador ni las pruebas. La detección de eventos DOM usa una lista limitada; directivas personalizadas pueden necesitar revisión. No se afirma compatibilidad validada de todos los componentes o de otras versiones de Neural.

Se comprobó la instalación limpia de 0.11.0 desde npm, el cliente del SDK, Codex CLI y el arranque sin conexión después de la instalación. No se ejecutó Claude Code. Consulta la [guía de configuración](../packages/mcp/README.md#conectar-codex-y-claude-code) y las [pruebas de compatibilidad](verification.md).

## CI y publicación

El [flujo de publicación](automatic-releases.md) verifica las PR y vuelve a comprobar el árbol integrado. La ejecución autorizada de `verify.yml` en `main` conserva las releases existentes y crea las etiquetas nuevas. Para el MCP, `publish-mcp.yml` verifica el artefacto, publica mediante npm Trusted Publishing con OIDC y comprueba la instalación pública. El registro de servidores MCP es un trámite independiente.

## Ampliación Native 0.2.0

La descripción anterior registra la publicación Web 0.1.0. La ampliación **0.2.0** reutiliza las cinco herramientas y la forma de respuesta Web, añadiendo `library: "native"`; la selección por defecto sigue siendo Web. La skill `skills/neural-ui` permanece intacta respecto a su release; la nueva `skills/neural-native` es independiente y se distribuye con la etiqueta `neural-native-v0.1.0`.

`scripts/native-api.mjs` extrae 67 entrypoints del paquete npm 0.1.0-beta.2, resuelve modelos heredados y registra los 28 tokens claros/oscuros sin ejecutar el runtime. `build:mcp` verifica los dos snapshots antes de empaquetarlos. Los catálogos usan archivos y hashes separados; la biblioteca nunca se convierte en una ruta proporcionada por el cliente.

Los recursos Native usan `neural-native://` y los Web conservan `neural-ui://`. El validador comparte el parser, pero aplica contratos por biblioteca: rechaza imports Web dentro de Native y viceversa, eventos inventados y versiones cruzadas. No ejecuta la fuente ni afirma que se haya compilado.

La verificación del tarball ampliado ejercita las cinco herramientas y recursos de ambas bibliotecas tras una instalación limpia con la red bloqueada. La versión pública 0.1.0 se sigue comprobando por separado para conservar la compatibilidad histórica. `test:mcp:registry:current` comprueba 0.2.0 contra el hash autorizado de `release-0.2.0.json`, incluyendo instalación y npx con ambos catálogos. Consulta el [README actual del paquete](../packages/mcp/README.md) para instalarlo.

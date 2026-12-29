# Neural AI

Skills oficiales de **Neural UI v2 Web**, **Neural UI React**, **Neural UI Vue**, **Neural Native**, **Neural React Native**, **Neural Charts Native**, **Neural Charts Web** y **Neural Maps**, con contratos verificables y un MCP compartido. La skill Web **0.1.18** usa **@neural-ui/core 2.6.1**. La skill Native 0.1.18 está verificada contra **@neural-ui/native 0.1.0-beta.26**, Angular Native 0.34.0 y Angular 22.2.2. La skill Charts Native **0.1.17** usa **@neural-charts/native 0.1.0-beta.27** con Charts Core **0.3.2**. Licencia MIT.

Skills especializadas, referencias bajo demanda y ejemplos compilables. El [servidor MCP local opcional](packages/mcp/README.md) se distribuye como [neural-ui-mcp en npm](https://www.npmjs.com/package/neural-ui-mcp) y mantiene catálogos separados. Las skills se instalan desde GitHub y el proyecto consumidor instala su librería y sus peers.

## Instalación rápida / Quick start

Usa Node.js 22.22.3 o posterior para el MCP. Desde la raíz del proyecto, ejecuta únicamente la línea de la skill que necesitas. Elige tu agente en el instalador. La skill y el servidor se pueden usar por separado.

Use Node.js 22.22.3 or later for MCP. In the project directory, run the command for your skill and choose your agent. The server and skills work independently.

```sh
npx skills add PedroMorenoTrujillo/neural-ai --skill neural-ui
npx skills add PedroMorenoTrujillo/neural-ai --skill neural-ui-react
npx skills add PedroMorenoTrujillo/neural-ai --skill neural-ui-vue
npx skills add PedroMorenoTrujillo/neural-ai --skill neural-native
npx skills add PedroMorenoTrujillo/neural-ai --skill neural-react-native
npx skills add PedroMorenoTrujillo/neural-ai --skill neural-charts-web
npx skills add PedroMorenoTrujillo/neural-ai --skill neural-charts-native
npx skills add PedroMorenoTrujillo/neural-ai --skill neural-maps
```

Para conectar el servidor local opcional, elige una línea según tu cliente. / Choose one command to connect your client to the optional local server.

```sh
codex mcp add neural-ui -- npx --yes neural-ui-mcp
claude mcp add --transport stdio neural-ui -- npx --yes neural-ui-mcp
```

Consulta los [15 catálogos y versiones](packages/mcp/README.md#herramientas) y los [parámetros y límites](docs/mcp.md#contrato-de-las-seis-herramientas). El catálogo predeterminado es `web` para Angular. Selecciona siempre la biblioteca de tu proyecto. El análisis es estático. Compila y prueba tu aplicación por separado.

See the [English setup guide](packages/mcp/README.md#english). The default catalogue is Angular UI (`web`). Select the matching `library`, check the installed package version, then compile and test your application separately.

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

[Skill neural-maps](skills/neural-maps/SKILL.md) · Desde la raíz del checkout / From the checkout root

```sh
npx skills add . --skill neural-maps
npm run verify:maps
npm run build:mcp
node packages/mcp/dist/cli.js
```

## Neural React Native

La [skill neural-react-native 0.1.0](skills/neural-react-native/SKILL.md) documenta los [73 componentes](skills/neural-react-native/references/components.md) de `@neural-ui/react-native` para iOS y Android. Incluye ejemplos TSX, los 30 campos de `NeuTokens` y los contratos de los 77 puntos de entrada públicos. [Documentación interactiva](https://react-native.neuralui.org/es/).

```sh
npx skills add PedroMorenoTrujillo/neural-ai --skill neural-react-native --agent codex claude-code --copy --yes
npm install @neural-ui/react-native
```

Para Expo y React Native, selecciona `library: "react-native"` en el MCP. Para Angular Native usa `native`. Para React DOM usa `react`. Elige la versión del paquete de componentes, independiente de la versión del servidor.

For Expo and React Native screens, select `react-native`. Retrieve `NeuButton` from `@neural-ui/react-native/button`. It requires a label and exposes `onPressed`. Open the [controlled form](skills/neural-react-native/examples/forms.tsx) and [typed theme](skills/neural-react-native/examples/theme.tsx) examples. Compile all skill examples against your installed mobile app with `node scripts/verify-react-native-examples.mjs /path/to/app` from this repository.

## Neural UI Vue

La [skill neural-ui-vue 0.1.2](skills/neural-ui-vue/SKILL.md) utiliza `@neural-ui/vue@1.1.1`. Incluye los contratos de componentes, directivas y tipos públicos de Vue. Prueba los ejemplos de [formulario](skills/neural-ui-vue/examples/forms.vue) y [tooltip](skills/neural-ui-vue/examples/overlays.vue) con `npm run verify:vue` después de instalar las dependencias y Chromium.

```sh
npx skills add PedroMorenoTrujillo/neural-ai --skill neural-ui-vue --agent codex claude-code --copy --yes
```

For Vue 3.5 projects install [@neural-ui/vue](https://www.npmjs.com/package/@neural-ui/vue), import its stylesheet once and choose `library: "vue"` in the [MCP server](packages/mcp/README.md#english). Use `charts-vue` for the separate chart adapter. Each catalogue contains the public declarations for its pinned npm package.

## Neural UI React

La [skill neural-ui-react 0.1.3](skills/neural-ui-react/SKILL.md) documenta `@neural-ui/react@1.1.1` con ejemplos TSX de formularios, tablas, diálogos y temas. Usa `library: "react"` para estos componentes y `library: "charts-react"` para gráficas.

```sh
npx skills add PedroMorenoTrujillo/neural-ai --skill neural-ui-react --agent codex claude-code --copy --yes
```

Para comprobar la correspondencia con npm, compilar los ejemplos y probarlos en el navegador, ejecuta `npm run verify:react` después de instalar las dependencias y Chromium.

## Neural Charts en el navegador

La [skill Neural Charts Web 0.2.3](skills/neural-charts-web/SKILL.md) incluye ejemplos comprobados para Charts Web 1.5.4, Charts Angular 1.2.0, Charts React 1.1.0 y Charts Vue 1.1.0. Selecciona `charts-web`, `charts-angular`, `charts-react` o `charts-vue` en el MCP según el paquete que use tu aplicación.

```sh
npx skills add PedroMorenoTrujillo/neural-ai --skill neural-charts-web --agent codex claude-code --copy --yes
```

## Neural Charts Native

La [skill neural-charts-native](skills/neural-charts-native/SKILL.md) cubre datos y opciones tipados, personalización, mapas de calor, paneles coordinados, navegación por niveles y accesibilidad. Sus siete ejemplos se comprueban con plantillas Angular estrictas. [Documentación y demos](https://charts-native.neuralui.org/)

```sh
npx skills add PedroMorenoTrujillo/neural-ai --skill neural-charts-native --agent codex claude-code --copy --yes
```

También puedes descargar la skill desde [GitHub Releases](https://github.com/PedroMorenoTrujillo/neural-ai/releases) y copiar su carpeta completa a `.agents/skills` o `.claude/skills`. En el MCP selecciona `library: "charts-native"`.

La skill también está disponible en [Skills.sh](https://www.skills.sh/pedromorenotrujillo/neural-ai/neural-ui). Consulta el [informe de distribución](docs/distribution.md) para la instalación con su CLI, la prueba en Angular limpio y el estado real de los directorios.

El MCP 0.12.0 requiere Node 22.22.3 o posterior y se puede iniciar con `npx --yes neural-ui-mcp`. Es un proceso stdio para conectar desde un cliente MCP. Consulta su [configuración para Codex y Claude Code](packages/mcp/README.md#conectar-codex-y-claude-code).

## Ampliación Native

La skill [neural-native](skills/neural-native/SKILL.md) tiene su propia versión 0.1.18. Consulta las versiones publicadas en [releases](https://github.com/PedroMorenoTrujillo/neural-ai/releases). Selecciona su catálogo con `library: "native"` en el MCP compartido.

- La skill Native documenta los puntos de entrada de npm, los tokens públicos para los temas claro y oscuro y ejemplos compilados de formularios, colecciones, listas agrupadas, navegación, overlays, temas y háptica.
- El MCP mantiene las seis herramientas y los URI Web. Todas admiten `library: "native"` y la versión Native explícita; omitir `library` conserva Web como predeterminado. No intercambia contratos entre productos.
- Las fuentes de verdad son los tipos del paquete publicado, su integridad npm y los ejemplos compilados. La prueba de navegador usa `@ng-native/web`; no se presenta como certificación de accesibilidad o comportamiento nativo.

Para instalar Native desde la rama predeterminada, ejecuta desde tu aplicación:

```sh
npx skills add PedroMorenoTrujillo/neural-ai --skill neural-native --agent codex claude-code --copy --yes
```

También puedes descargar el archivo de la release o copiar **toda** la carpeta `skills/neural-native` a `.agents/skills/neural-native` (Codex) o `.claude/skills/neural-native` (Claude Code), sin sobrescribir una copia existente. Invócala con `$neural-native` o `/neural-native` según el cliente. El paquete es autocontenido; el MCP es opcional.

Para verificar la ampliación:

```sh
npm ci
npm ci --prefix packages/mcp
npm run verify:native
npm run verify:mcp
```

Los ejemplos se importan directamente desde la carpeta de la skill y se compilan con plantillas Angular estrictas. Sus doce recorridos de navegador cubren las seis composiciones en vertical y horizontal. Las pruebas del cliente MCP comprueban herramientas, recursos, versiones y rechazo de cruces Web/Native. Las instrucciones siguientes usan la rama predeterminada. Comprueba las versiones de la skill y de la biblioteca antes de aplicar un ejemplo.

## Instalar en Codex

Desde el directorio de tu aplicación, en macOS/Linux o Git Bash. Usa un directorio de descarga nuevo:

```sh
git clone --depth 1 https://github.com/PedroMorenoTrujillo/neural-ai.git neural-ai-skills
mkdir -p .agents/skills
test ! -e .agents/skills/neural-ui && cp -R neural-ai-skills/skills/neural-ui .agents/skills/neural-ui
```

La última línea evita sobrescribir una instalación existente. Conserva la carpeta completa, incluidas references, examples y LICENSE. Reinicia la sesión si no aparece y solicita: `Usa $neural-ui para crear un formulario de clientes con Neural UI 2.6.1 y Angular 22`.

Para instalar a nivel de usuario, copia la misma carpeta a `~/.agents/skills/neural-ui` en lugar de la ruta del proyecto. No instales dos copias con el mismo nombre en ubicaciones que Codex descubra simultáneamente.

## Instalar en Claude Code

Después de clonar como arriba, desde el directorio de tu aplicación:

```sh
mkdir -p .claude/skills
test ! -e .claude/skills/neural-ui && cp -R neural-ai-skills/skills/neural-ui .claude/skills/neural-ui
```

Para instalación personal usa `~/.claude/skills/neural-ui`. Abre una sesión y ejecuta `/neural-ui` con la tarea, o pide una implementación de Neural UI v2 para activar la selección por descripción.

Otros agentes que implementen Agent Skills pueden cargar la misma carpeta desde su ubicación de skills. El formato portable está validado; cada agente conserva sus propias reglas de descubrimiento. Se ha comprobado la selección de las siete skills con Codex. La generación completa de aplicaciones y las pruebas con Claude Code quedan pendientes. El [protocolo de evaluación](tests/agent-scenarios.md) registra lo pendiente.

Ubicaciones y formato contrastados con [Codex](https://developers.openai.com/codex/skills/), [Claude Code](https://code.claude.com/docs/en/skills) y [Agent Skills](https://agentskills.io/specification) el 15 de octubre de 2026.

## Contenido

```text
skills/neural-ui/
  SKILL.md
  LICENSE
  references/
    installation.md, components.md, forms.md, state.md
    theming.md, layout-accessibility.md, ssr.md
    migration.md, versioning.md
    api/                    # Puntos de entrada, índice y tokens públicos
  examples/                 # forms, table, navigation, overlays, theme
scripts/                    # extracción, validación, enlaces, procedencia y empaquetado
shared/usage-validator.mjs  # validador único para Skill y MCP
packages/mcp/               # servidor TypeScript stdio y paquete npm independiente
tests/
  *.test.mjs                # contratos, instalación y compilación negativa
  browser/                  # escenarios reales en Chromium
  integration/              # fixture Angular CLI: browser + SSR/hidratación
  agent-scenarios.md         # evaluaciones de agentes pendientes
evidence/                   # npm integrity, commit fuente, política y snapshot API
.github/workflows/verify.yml
docs/verification.md
```

La entrada principal contiene las reglas esenciales y enlaza referencias especializadas. No carga todo el catálogo de componentes al activar la skill. Cada referencia de API se deriva del paquete distribuido; la política oficial del código fuente excluye entrypoints internos aunque estén físicamente exportados.

La skill Web cubre instalación, componentes, formularios, estado, tablas, navegación, overlays, temas, accesibilidad, SSR y migración. Neural Native queda fuera de esa skill Web y usa su propia [skill especializada](skills/neural-native/SKILL.md).

## Verificar el proyecto

Para mantenedores: Node **22.22.3** y npm. Las dependencias son herramientas de desarrollo, no requisitos de instalación de la skill.

```sh
npm ci
npx playwright install chromium
npm run verify
npm run check:links
npm run check:sources
```

`verify` comprueba snapshot API, estructura portable de SKILL.md, integridad npm, enlaces locales, imports públicos, selectores, bindings, tokens, pruebas de regresión, compilación Angular estricta y escenarios de navegador contra SSR real. Los ejemplos de la skill se importan directamente en el fixture: no existe una copia de prueba que pueda divergir.

Las pruebas de contratos incluyen imports/exportaciones inexistentes, entrypoints internos, Neural Native, componentes eliminados, cambios de inputs y referencias rotas. El compilador Angular rechaza además un import desde el barrel incorrecto, una tabla sin rowKey y un modelo open inventado para Dialog. Las pruebas de navegador cubren edición/validación/reset, Select, ordenación/selección, Tabs con teclado, cierre aceptado/rechazado y foco, presets, SSR sin JavaScript, hidratación sin errores y viewport estrecho.

GitHub Actions verifica Web, Native y MCP antes de publicar. La sincronización manual prepara una PR para Pedro con cada baseline y versión independiente; conserva Angular y Angular Native. Al integrar cambios revisados en main, publica los assets de las skills que cambien y el MCP mediante npm OIDC. Consulta el [flujo y sus límites de seguridad](docs/automatic-releases.md).

Consulta [resultados y límites de verificación](docs/verification.md). La cobertura de navegador se limita a los ejemplos incluidos y Chromium; no equivale a auditar cada componente ni a certificar WCAG.

## Actualizar Neural UI

1. Cambia el pin exacto de @neural-ui/core y actualiza el lockfile.
2. Registra la integridad npm y un commit fuente correspondiente en evidence/sources.json. Revisa la política oficial de soporte antes de actualizar evidence/upstream-policy.json.
3. Ejecuta `npm run api:generate` y revisa el diff de exports, tipos, inputs/outputs, tokens y estilos. El generador también elimina referencias de entrypoints retirados.
4. Adapta únicamente las guías de comportamiento y los ejemplos afectados. Actualiza los metadatos de versión de la skill y las instrucciones de instalación.
5. Ejecuta toda la verificación y las evaluaciones de agentes que correspondan antes de publicar una nueva etiqueta.

`npm run api:check` nunca actualiza automáticamente la referencia revisada: falla ante deriva. La extracción usa el AST y el resolver de TypeScript sobre los tipos públicos, no expresiones regulares aplicadas al README. Conserva hashes de las declaraciones completas y de los estilos para detectar cambios que requieran revisión.

Para preparar una distribución: `npm run release:prepare`, con los cambios de la skill ya confirmados en Git. Produce un tar.gz de la carpeta instalable y SHA256SUMS en dist. La publicación se hace con una etiqueta versionada y GitHub Releases; no se publica un paquete npm.

## Fuentes y alcance

- [Código oficial](https://github.com/PedroMorenoTrujillo/neural-ui-workspace), commit exacto en [evidence/sources.json](evidence/sources.json).
- [Paquete 2.6.1 en el registro npm](https://registry.npmjs.org/@neural-ui%2fcore/2.6.1), con SHA-512 comprobable.
- [Documentación oficial v2](https://ui.neuralui.org/v2/).

El paquete publicado y sus contratos públicos son la referencia principal para APIs consumibles. Los documentos históricos de migración no sustituyen los tipos de 2.6.1. Este proyecto no modifica Neural UI ni requiere acceso a su repositorio para usar la skill.

## Comunidad

La [clasificación de Angular](https://aipluginindex.com/tools/angular) es una referencia de descubrimiento. La posición no mide el uso ni las instalaciones.

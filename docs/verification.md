# Verificación de Neural AI

## MCP 0.11.0 y siete skills

Tras la publicación, se descargó el tarball de npm y se comparó byte a byte con el candidato. Coincidieron el SHA-256 de la [release](https://github.com/PedroMorenoTrujillo/neural-ai/releases/tag/mcp-v0.11.0) y la integridad SHA-512 del registro. La instalación limpia desde npm permitió consultar 347 puntos de entrada y cotejar 596 documentos y 42 ejemplos por stdio. También se descargaron los siete archivos de skills y se comprobó su contenido frente a una instalación nueva del repositorio público con el CLI de skills.

### Comparación previa a la publicación

La referencia de partida fue el servidor 0.10.0 instalado desde npm. El candidato se empaquetó en local y se instaló en otro directorio con caché vacía y peers estrictos. Consulta [el inventario comprobado](../evidence/mcp/package-verification.json) y [la auditoría de dependencias](../evidence/mcp/security-audit.json).

| Comprobación por stdio | npm 0.10.0 | 0.11.0 por defecto | 0.11.0 con opción explícita |
| --- | ---: | ---: | ---: |
| Campos con descripción y ejemplo | 0/26 | 29/29 | — |
| Lista de herramientas en bytes JSON | 8.735 | 12.539 | — |
| Exportaciones de Maps Web en bytes | 40.714 | 40.714 | 1.695 |
| Exportaciones de Vue UI en bytes | 30.930 | 30.974 | 1.238 |
| Diagnóstico de 1.100 imports desconocidos en bytes | 61.736 | 61.736 | 451 |

Cada medida cuenta una sola representación en UTF-8. Para la última columna se pidió la primera página con `limit: 25` o el resumen con `compact: true`. Las llamadas sin esos campos conservan el formato de 0.10.0. Los diagnósticos individuales que superan 256 KiB devuelven un error explícito con instrucciones para dividir la entrada o solicitar el resumen. El lote mantiene sus límites anteriores.

Se ejecutaron los consumidores de referencia extraídos de 5d0dfae indicando la versión del catálogo correspondiente. Las seis herramientas conservaron las claves predeterminadas de los resultados. Los seis catálogos sin cambios admitieron su versión anterior. Los ocho actualizados rechazaron solicitudes fijadas a versiones antiguas. Para comprobar la paginación, [las pruebas de compatibilidad](../tests/mcp/compatibility.test.mjs) reconstruyen todas las exportaciones en orden y las comparan con cada una de las 347 entradas del paquete.

La verificación del paquete compara todos los recursos con sus fuentes y comprueba que cada ejemplo se puede recuperar y analizar en su catálogo. Las compilaciones TypeScript, Angular y Vue y las pruebas de navegador se ejecutan aparte. Para reproducirlas usa `npm run verify`, `npm run verify:native`, `npm run verify:react`, `npm run verify:vue`, `npm run verify:charts-web`, `npm run verify:maps` y `npm run verify:mcp`. Antes de crear las etiquetas usa `npm run test:clean-install -- --local`.

Con Codex CLI 0.180.0 se comprobó el descubrimiento de las siete skills, la enumeración de herramientas y recursos y la consulta de MapHandle y de un ejemplo de Maps React mediante app-server. Se usó un directorio de prueba independiente. Se comprobó además [la elección por intención en Codex](../tests/agent-scenarios.md). Quedan pendientes las sesiones de Claude Code y la generación de aplicaciones completas. No se realizaron pruebas en dispositivos físicos.


## Neural Maps React y Vue · skill Maps 0.2.0 · MCP 0.10.0

La versión 0.10.0 utilizaba Core, Web y Angular 1.0.1 y React y Vue 1.0.0, instalados desde el registro npm con resolución estricta de dependencias. Los cinco catálogos se contrastan con las declaraciones y las exportaciones reales. Sus cinco ejemplos compilan con TypeScript estricto, plantillas Angular estrictas y Vue SFC. Los ejemplos React y Vue renderizan SVG antes del montaje en servidor; Chromium verifica el montaje, la selección, el restablecimiento y la limpieza tras desmontar.

La verificación del servidor MCP incluye 25 pruebas, transporte stdio, validación de consumos por ámbito y paquete aislado sin acceso a red en ejecución. La auditoría de dependencias de producción no comunica vulnerabilidades conocidas. La publicación seguirá la política de revisión y publicación autorizada del repositorio.

## Angular Native 0.33.0 · skills Native 0.1.11 y Charts Native 0.1.9 · MCP 0.5.3

- La skill Native utiliza Neural Native beta.17 y pasó los recorridos del renderer de navegador. La skill Charts Native utiliza Charts Native beta.18. El consumidor con las dos librerías y Core 0.1.5 compila los ejemplos con validación estricta de plantillas y dependencias.
- La prueba nativa de ambas librerías cubrió la carga del catálogo, el navegador de rangos y la llamada háptica en emulador Android y simulador iOS. Los web showcases y las pruebas de navegador cubren por separado el renderer web.

## Core 2.3.2 y Angular Native 0.32.0 · MCP 0.5.2

- La skill Web 0.1.7 usa Core 2.3.2. La verificación cubrió ocho recorridos de Chromium, incluido SSR, y la instalación de la skill con su CLI en una aplicación Angular limpia.
- La skill Native 0.1.10 usa Neural Native beta.16. Pasaron doce recorridos del renderer de navegador. La skill Charts Native 0.1.8 usa Charts Native beta.17. Sus seis ejemplos compilaron con plantillas Angular estrictas en el consumidor que instala las dos librerías con Angular Native 0.32.0.
- Pasaron las dieciséis pruebas del MCP y la comprobación del tarball con un cliente stdio instalado en un consumidor aislado. Se volvió a comprobar la compatibilidad de los catálogos de Charts Web, Angular, React y Vue con sus ejemplos en Chromium.

## Angular Native 0.30.0 · skills Native 0.1.9 y Charts Native 0.1.7 · MCP 0.5.1

- Neural Native beta.14 y Charts Native beta.15 se validaron con Angular Native 0.30.0. No se detectaron cambios en los contratos públicos de los catálogos. El consumidor conjunto mantiene Charts Core 0.1.5.
- En Android API 35 e iOS 27.2 se probaron VirtualList, SectionList y DataView en la aplicación independiente de Neural Native. Charts Native pasó convivencia y navegador de rangos en Android, y selección táctil, navegador de rangos y rotación con selección en iOS.
- En la distribución de Neural AI pasaron los doce recorridos de navegador de Neural Native, los seis ejemplos Angular estrictos de Charts Native y las dieciséis pruebas del servidor MCP.

## Charts Vue 1.0.0 · skill Charts Web 0.2.0 · MCP 0.5.0

- El consumidor instala Vue desde npm junto con las versiones fijadas de Charts Web, Angular y React. El catálogo del MCP se comprueba contra las declaraciones públicas de `@neural-charts/vue@1.0.0`.
- El ejemplo de Vue usa una leyenda controlada. La prueba de Chromium comprueba el montaje del SVG, el cambio de visibilidad desde la leyenda y la limpieza al desmontar el componente.
- El cliente MCP comprueba `charts-vue`, el recurso de referencia y el ejemplo `line-vue`, también desde el paquete instalado en un consumidor aislado.

## Charts Web, Angular y React · skill 0.1.0 · MCP 0.4.0

- Los catálogos se extraen de Charts Web 1.2.2, Charts Angular 1.1.1 y Charts React 1.0.0 instalados desde npm. El consumidor conserva un lockfile estricto de la combinación.
- Los tres ejemplos compilan con TypeScript y plantillas Angular estrictas. En Chromium se comprueban el renderizado SVG, la actualización de Angular desde el teclado, el desmontaje de Web y la leyenda controlada y limpieza de React.
- El cliente MCP comprueba las APIs, ejemplos y recursos de los tres catálogos y rechaza versiones o paquetes cruzados. Las mismas consultas se prueban en el paquete npm instalado en un consumidor aislado.

## Angular Native 0.29.0 · skills Native 0.1.8 y Charts Native 0.1.6 · MCP 0.3.10

- Neural Native beta.13 y Charts Native beta.14 se verificaron a partir de los paquetes de npm. La comparación con beta.11 no detectó cambios en los contratos públicos de los catálogos. Charts Native sigue usando Charts Core 0.1.5 en el consumidor conjunto.
- Los doce recorridos de Neural Native pasaron en Chromium y los seis ejemplos de Charts Native compilaron con plantillas Angular estrictas. Se verificaron 16 pruebas del servidor MCP y la instalación del tarball en un consumidor aislado. Las pruebas de las skills cubren el navegador y la compilación.

## Charts Core 0.1.5 · skill Charts Native 0.1.5 · MCP 0.3.9

El catálogo de Charts Native usa `@neural-charts/native@0.1.0-beta.11` con `@neural-charts/core@0.1.5` y Angular Native 0.27.0. El consumidor conjunto instala ambas bibliotecas Native desde npm y compila los ejemplos de Charts con Angular en modo estricto. Las pruebas del laboratorio verificaron selección táctil, zoom y selector de rango en Android e iOS.

## Listas y selector de rango · skills Native 0.1.7 y Charts Native 0.1.4 · MCP 0.3.8

Los catálogos fijan `@neural-ui/native@0.1.0-beta.11` y `@neural-charts/native@0.1.0-beta.10`. Los dos usan Angular Native 0.27.0. Charts Native conserva `@neural-charts/core@0.1.3`.

Los ejemplos incluyen una Section List con refresco controlado y un selector de rango conectado a un gráfico de líneas tipado. El consumidor conjunto comprueba la resolución de los paquetes y compila ambos controles con Angular en modo estricto. Cada biblioteca también se verificó por separado en los laboratorios de Android e iOS.

## Angular Native 0.27.0 · skills Native 0.1.6 y Charts Native 0.1.3 · MCP 0.3.7

Base de los catálogos nativos: **@neural-ui/native 0.1.0-beta.10**, **@neural-charts/native 0.1.0-beta.8** y **Angular Native 0.27.0**. El catálogo web usa Core 2.1.0.

Los laboratorios ejecutaron ambos paquetes en aplicaciones Android e iOS instaladas en emuladores y simuladores. Verificamos que el código, las declaraciones y los recursos distribuidos coinciden con las candidatas y registramos la procedencia de los paquetes publicados en [Native](https://github.com/PedroMorenoTrujillo/neural-native/actions/runs/45291235002) y [Charts Native](https://github.com/PedroMorenoTrujillo/neural-charts-native-library/actions/runs/45292086229).

## Angular Native 0.25.0 · skills Native 0.1.5 y Charts Native 0.1.2 · MCP 0.3.5

La base verificada del 21 de noviembre de 2026 es **@neural-ui/native 0.1.0-beta.9**, **@neural-charts/native 0.1.0-beta.7** y **Angular Native 0.25.0**. Web conserva Core 2.0.8 y su versión independiente de skill. Las declaraciones públicas de las dos bibliotecas nativas no cambian respecto a la base anterior. La actualización incluye el montaje web con Angular 22.3; Charts corrige además el aviso de anchuras de Variwide cuando se ocultan todas sus series.

Native supera 68 comprobaciones en un APK Android instalado y otras 68 en la app del simulador iOS. Charts supera las 62 familias y los recorridos ampliados en Android, más los 90 métodos XCTest en iOS. La rampa Android tiene 26 escenarios renderizados y diez rechazos previstos por límites de etiquetas o geometría. No se confunden esos rechazos con gráficas dibujadas. La app conjunta se prueba con Angular 22.3.0 y Expo SDK 58; el catálogo completo de controles mantiene su base Expo SDK 57 comprobada.

Los 483 archivos publicados de Native y los 508 de Charts son idénticos, byte por byte, a los paquetes candidatos instalados en esas apps. Se verifican las integridades del registro, los commits y los pipelines de [Native beta.9](https://github.com/PedroMorenoTrujillo/neural-native/actions/runs/44869433533) y [Charts beta.7](https://github.com/PedroMorenoTrujillo/neural-charts-native-library/actions/runs/44870200073). Los consumidores normales usan npm y resolución estricta de peers; no se parchean módulos instalados ni se enlazan fuentes locales.

Las referencias se regeneran desde los paquetes publicados. Pasan los ejemplos Angular estrictos, los doce recorridos de navegador de la skill Native y las pruebas de MCP 0.3.5 con un cliente real por stdio, aislamiento de catálogos, denegación de red y verificación del paquete. La publicación real se comprueba de nuevo mediante su SHA autorizado, una instalación limpia del registro, el binario instalado y npx. La auditoría de sus dependencias de producción no encuentra vulnerabilidades conocidas. Las skills también superan el validador portátil de Codex.

Los resultados nativos corresponden a emuladores y simuladores. No certifican hardware físico, vibración física, lectores de pantalla ni rendimiento sostenido. Las pruebas de navegador de las skills y del showcase se mantienen separadas de la aceptación de las apps instaladas.

## Native 0.1.3 y MCP 0.2.6

La skill Native 0.1.3 usa **@neural-ui/native 0.1.0-beta.7**, Angular Native **0.22.2** y Angular **22.2.2**. Se han verificado el SHA-512 del paquete npm, el tag y el [pipeline de publicación del commit `279360579e42672d969f0bc3247435cf8a7ba33d`](https://github.com/PedroMorenoTrujillo/neural-native/actions/runs/42289074651). La migración del framework se ha revisado explícitamente; el sincronizador sigue sin decidirla automáticamente.

Pasan las 68 entradas públicas, los 28 tokens, los seis ejemplos con plantillas estrictas y los doce recorridos nativos en el host de navegador, en vertical y horizontal. También pasan los 22 tests Node, los ocho escenarios Web con Core 2.0.4 y la instalación en un consumidor limpio. La API pública de Native se mantiene; beta.7 corrige el color nativo del placeholder de Input Mask e Input Tags al cambiar de tema.

MCP 0.2.6 supera sus 16 pruebas de protocolo y seguridad, el paquete en un consumidor aislado sin acceso a red y la auditoría de dependencias de producción. Pasan además las siete pruebas de política de publicación y las verificaciones de enlaces y procedencia. La skill Web conserva su versión 0.1.2 y su base Core 2.0.4.

La librería beta.7 ha superado 457 pruebas unitarias y, en aplicaciones standalone con Expo SDK 57 y React Native 0.86.3, 68 comprobaciones en Android y 68 en el simulador iOS. Se han revisado 406 capturas intencionales, incluidos los estados claros, oscuros, horizontales y la selección real de un documento con error y reintento de subida simulada. El archivo publicado y el candidato instalado en esas aplicaciones contienen los mismos 483 archivos, verificados byte por byte.

Un consumidor adicional con la base de la plantilla actual —Expo SDK 58, React Native 0.88 y React 19.3— supera instalación estricta, compilación, 74 pruebas y bundles Android/iOS. Este último control no equivale a una batería de aplicaciones SDK 58 instaladas. Los recorridos del laboratorio tampoco certifican dispositivos físicos, vibración física ni lectores de pantalla; las pruebas de navegador de la skill se mantienen separadas de la evidencia nativa.

## Native 0.1.2 y MCP 0.2.5

La skill Native 0.1.2 usa el paquete publicado **@neural-ui/native 0.1.0-beta.6**, Angular Native **0.21.0** y Angular **22.2.2**. Se han verificado la integridad SHA-512 del tarball, el tag y el pipeline de publicación del commit `1f6bbd25e5b285e426a7353c2bd8faf86539201a`. La actualización del framework se ha revisado explícitamente; el sincronizador automático no decide migraciones de framework.

Pasan las 68 entradas públicas, los 28 tokens, los seis ejemplos con plantillas estrictas y sus doce recorridos de navegador en vertical y horizontal. No se han añadido ni eliminado contratos públicos respecto a beta.5. Los 22 tests Node, los ocho escenarios Web con Core 2.0.4 y la instalación en un consumidor limpio también pasan.

MCP 0.2.5 supera las 16 pruebas de protocolo y seguridad, la ejecución del paquete en un consumidor aislado con denegación de red y la auditoría de producción sin vulnerabilidades conocidas al comprobarla. La política de publicación conserva sus siete pruebas de autorización, procedencia y separación de versiones.

La librería beta.6 se ha probado además en apps standalone: 68 comprobaciones en Android y 68 en el simulador iOS, con selección real de documentos, háptica nativa, ciclo de vida y orientación horizontal. Se han revisado 390 capturas claras, oscuras y horizontales. Estos recorridos pertenecen al laboratorio de la librería; las pruebas de la skill usan el host de navegador y no certifican dispositivos físicos ni lectores de pantalla.

## Native 0.1.1 y MCP 0.2.3

La skill Native 0.1.1 utiliza el paquete npm **@neural-ui/native 0.1.0-beta.5**, Angular Native **0.19.2** y Angular **22.2.2**. Se han regenerado sus 68 entradas públicas y 28 tokens desde las declaraciones distribuidas, sin reutilizar contratos del catálogo Web.

Incluye seis ejemplos compilados con plantillas estrictas. Los doce recorridos de navegador pasan en vertical y horizontal, incluida la preferencia háptica con un módulo no disponible. No se afirma que el navegador vibre ni que estas pruebas certifiquen dispositivos físicos.

El MCP incorpora el adaptador opcional de háptica, los miembros públicos de NeuHaptics y el input por control. Pasan las 16 pruebas de protocolo y seguridad, incluidas peticiones reales al servicio y al ejemplo háptico desde un cliente SDK. También pasa la instalación aislada del tarball con la red bloqueada durante la ejecución. La auditoría de dependencias de producción del MCP no registra vulnerabilidades conocidas al verificarlo. Los ocho escenarios Web siguen pasando con Core 2.0.4.

El flujo de publicación por tags comprueba versión, rama de procedencia e integridad del artefacto antes de usar OIDC. El permiso inicial del publicador en npm se configura por separado; añadir el workflow no equivale a autorizarlo en el registro. Las evidencias de publicaciones anteriores se conservan como registros históricos.

## Actualización Web 0.1.1 y MCP 0.2.1

Baseline comprobado el 27 de octubre de 2026: **@neural-ui/core 2.0.3**, Angular/CDK/CLI 22.2.2 y TypeScript 6.0.3. Se han regenerado las referencias desde el paquete npm y verificado su SHA-512 y el commit de publicación `748b85a3b4e9a183b306eaa00cf64d4deb58de21`.

La comparación con 2.0.1 conserva los 96 entrypoints admitidos, las firmas públicas y los 262 tokens. Solo cambia el hash de una declaración de CascadeSelect; no cambia su contrato público. La política de soporte coincide con la del commit publicado.

La compilación Angular estricta y los ocho escenarios Web de navegador pasan con 2.0.3. También pasan los diez recorridos Native, las quince pruebas del MCP y el paquete instalado en un consumidor aislado con la red bloqueada durante la ejecución. Una aplicación Angular limpia instala la skill en las carpetas de Codex y Claude Code, comprueba la integridad del paquete 2.0.3, compila y supera sus dos escenarios adicionales de navegador. La auditoría de dependencias de producción del MCP no informa vulnerabilidades conocidas.

El catálogo Native continúa en `@neural-ui/native@0.1.0-beta.2` y la skill Native en 0.1.0. El MCP 0.2.1 exige Web 2.0.3 si se indica una versión; rechaza 2.0.1 en lugar de mezclar contratos. Los consumidores que necesiten Core 2.0.1 pueden conservar la skill Web 0.1.0 y MCP 0.2.0. Las etiquetas y evidencias históricas no se reescriben.

Estas comprobaciones no añaden sesiones independientes de generación en Codex o Claude Code ni certificación de dispositivos o accesibilidad. Los límites descritos más abajo siguen vigentes.

## Verificación original de Web 0.1.0

Baseline: @neural-ui/core 2.0.1; Angular/CDK/CLI 22.2.2; TypeScript 6.0.3; Playwright 1.63.0. Validación local ejecutada el 15 de octubre de 2026 en macOS. Los resultados de CI se consultan en la pestaña Actions del repositorio.

La fase posterior de distribución añade una instalación desde GitHub en una aplicación Angular independiente y dos escenarios de navegador nuevos. Está documentada en [el informe de distribución](distribution.md), con su script reproducible y los estados de publicación.

| Comprobación | Resultado local | Alcance |
| --- | --- | --- |
| Procedencia | Superada | SHA-512 del tarball npm, versión de código fuente y política oficial del commit registrado |
| API generada | Superada | 96 entrypoints admitidos, aliases de inputs/outputs, tipos exportados, hashes completos y 262 tokens públicos |
| SKILL.md | Superada | YAML real, campos portables, nombre, descripción, metadatos y entrada breve |
| Referencias y ejemplos | Superada | Enlaces locales, imports/exportaciones, selectores, bindings y tokens |
| Pruebas Node/Angular negativas | 11 superadas | Contratos ausentes, deriva, versiones antiguas, aislamiento Native/internos, formato, referencias e instalación autocontenida |
| Build Angular | Superado | Templates estrictos, bundles browser y servidor; mismos archivos de examples |
| Chromium | 8 superadas | Formularios, Select, Table, Tabs, Dialog, temas, SSR/hidratación y layout estrecho |
| Enlaces externos | Superada | Respuestas HTTP de las fuentes y enlaces documentados; informe generado en test-results/links.json |
| Codex: descubrimiento y generación | Pendiente | No se ejecutó una sesión independiente usando la skill instalada |
| Claude Code: descubrimiento y generación | Pendiente | No se ejecutó una sesión independiente usando la skill instalada |

Los tests de instalación copian la carpeta completa a ubicaciones temporales .agents/skills y .claude/skills y vuelven a resolver todos sus enlaces locales. Demuestran que la distribución es autocontenida. No demuestran la selección automática o la calidad de generación de un agente.

Las pruebas SSR sirven HTML por petición desde el servidor local de Angular CLI. Un navegador sin JavaScript comprueba contenido inicial real; un navegador con JavaScript interactúa con los mismos controles y falla ante errores de consola o hidratación. Esto no despliega ningún servicio.

Durante el desarrollo, las pruebas detectaron y corrigieron los contratos de Select single y Table.selectionChange.next, la allowlist de hosts para SSR local y el reset CSS border-box necesario para el layout de la muestra. Se corrigieron también localizadores que confundían el texto del icono de error con el mensaje y la sincronización al reabrir Dialog. El paquete de Neural UI se mantuvo intacto.

Los informes de enlaces y navegador se generan en test-results. GitHub Actions conserva artefactos brevemente solo si una ejecución falla. No se incluyen trazas con rutas locales en la distribución de la skill.

Limitaciones: solo baseline 2.0.1; solo Chromium; no auditoría exhaustiva de los componentes; no prueba de lector de pantalla ni certificación WCAG; sin integración remota de Table ni codemod automático de v1; evaluaciones de agentes pendientes según [el protocolo](../tests/agent-scenarios.md). El catálogo generado certifica la extracción estructural, no el comportamiento completo de cada export.

## Ampliación Native del 27-10-2026

Baseline adicional: `@neural-ui/native@0.1.0-beta.2`, Angular Native/renderer Web 0.18.2 y Angular 22.2.2. La skill Native tiene ciclo propio y no cambia las instrucciones de la skill Web publicada.

- Extracción comprobable desde 67 entrypoints, incluyendo bindings heredados y los 28 tokens claros/oscuros. El paquete instalado se contrasta con su integridad npm y el commit público registrado en `evidence/native-sources.json`.
- Los cinco ejemplos importados directamente de la skill pasan el compilador Angular con `strictTemplates`. Su fixture usa `@ng-native/web`, no imitaciones HTML de los componentes.
- Diez recorridos de navegador ejercitan formularios, selección y filtrado, cambio real de contenido de navegación, apertura/cierre de modal con footer proyectado y cambio de tema. Se prueban 390×844 y 844×390, errores de página y desbordamiento horizontal.
- Quince pruebas MCP cubren el catálogo Web existente y el nuevo catálogo Native, el cliente SDK real, los cinco tools, recursos, parsers, integridad, límites, selección de biblioteca y rechazo de versiones/imports cruzados.
- La prueba del paquete instalado verifica ambas bibliotecas con la red bloqueada durante la ejecución del servidor. Descargar o instalar dependencias sí necesita npm.

Estos resultados son de compilación, transporte y navegador, no una nueva prueba de hardware iOS/Android ni de VoiceOver/TalkBack. Tampoco se han ejecutado sesiones independientes de generación en los hosts Codex y Claude Code. La instalación pública del MCP se contrasta con el registro y el hash de release; la skill Native usa la etiqueta independiente `neural-native-v0.1.0`.

Antes de anunciar compatibilidad probada con cada agente, ejecutar los escenarios del protocolo y adjuntar versiones, prompts, diffs, builds y resultados de interacción. Para ampliar versiones de Neural, regenerar contratos y volver a verificar antes de cambiar el soporte declarado.
## Actualización Web 0.1.2 y MCP 0.2.2

La actualización utiliza `@neural-ui/core@2.0.4`, publicado desde el commit `f691969df36bd402dbe2d62ed6adaaa4799b55d9`. Las referencias se regeneran desde las declaraciones distribuidas por npm y su integridad registrada en `evidence/sources.json`.

Incluye el nuevo input público `closeLabel` de Dialog. La prueba con el cliente MCP consulta ese input y valida un componente Angular que lo utiliza; también comprueba que las peticiones fijadas al catálogo Web 2.0.3 se rechacen en el servidor actualizado. Native conserva su baseline 0.1.0-beta.2.

Pasan las 11 pruebas de contratos, ocho escenarios Web con plantillas Angular estrictas y SSR, diez escenarios de los ejemplos Native mediante su renderer Web, y 15 pruebas MCP con el cliente oficial sobre stdio real. El paquete MCP se ha instalado de forma aislada con la red bloqueada: las cinco herramientas, los recursos y ambos catálogos funcionan. La auditoría de dependencias de producción no detecta vulnerabilidades conocidas; la skill también pasa el validador de estructura de Codex.

El archivo publicado es `neural-ui-mcp-0.2.2.tgz`, con 15 archivos y SHA-256 `0986755e0e489af97f0bf25ae3eabbd8faf5eeb77b68bb255071b556162eb62a`. La descarga pública coincide exactamente con ese archivo verificado; pasan la instalación limpia, el binario y `npx` con un cliente SDK real y los dos catálogos. La evidencia actual está en `evidence/mcp/release-0.2.2.json` y `evidence/mcp/publication.json`. Estas pruebas no equivalen a una sesión de un agente dentro de Codex o Claude Code, ni a pruebas en dispositivos Native físicos. Los resultados y límites de las publicaciones anteriores se conservan.

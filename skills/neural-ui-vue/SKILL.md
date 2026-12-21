---
name: neural-ui-vue
description: Build, review and debug Vue 3 interfaces with @neural-ui/vue, typed SFCs, named models, slots and directives. Use for Neural UI Vue components. For the @neural-charts/vue renderer use neural-charts-web.
license: MIT
metadata:
  author: PedroMorenoTrujillo
  version: "0.1.0"
  library-version: "1.0.0"
---

# Neural UI Vue

Check `npm ls @neural-ui/vue vue` in the consumer first. This reference targets `@neural-ui/vue@1.0.0` with Vue 3.5. If the installed version differs, check its declarations before adapting an example.

1. Install `npm install @neural-ui/vue@1.0.0` and import `@neural-ui/vue/style.css` once at the application entry.
2. Find the exact public export in the [Vue index](references/components.md). Use named imports from `@neural-ui/vue`. Check the declared props, required values, events and slot parameters on the relevant page. Import types with `import type`.
3. Start with [a form](examples/forms.vue) or [a tooltip directive](examples/overlays.vue). Bind the model name in the declaration. For example, use `v-model:value` for NeuInput and `v-model:checked` for NeuCheckbox. Preserve a visible label and test keyboard focus, disabled controls and mobile reflow.
4. For MCP, select `library: "vue"` and version `1.0.0`. Use `get_api` with entrypoint `@neural-ui/vue` and the exported symbol. For chart adapters select `charts-vue` separately. Use the actual SFC filename for `validate_usage`. The static check cannot resolve dynamic bindings, verify template expressions or compile a project.
5. Run the project's `vue-tsc --noEmit`, build and interaction tests. Compare with the [English](https://ui.neuralui.org/vue/v1/en) or [Spanish](https://ui.neuralui.org/vue/v1/es) Vue showcase.

## Uso en español

Consulta el [índice de Vue](references/components.md) y comprueba la versión instalada. Usa los nombres públicos de Vue y el modelo de cada campo. Revisa los ejemplos de [formulario](examples/forms.vue) y [ayuda contextual](examples/overlays.vue). Valida la aplicación con el compilador de Vue y prueba la interacción con teclado y en móvil.

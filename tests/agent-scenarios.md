# Skill selection and application checks

## Intent probes in Codex

[Inputs and observations](skill-intent.json) record eight short tasks in separate ephemeral Codex CLI sessions. Extract all seven skill archives to a disposable project's .agents/skills directory. Give the project the dependencies listed for the case. Send only the task and the common suffix with the dependency object substituted. Keep the expected skill, checks and observations out of the prompt. Use the existing ChatGPT session and read-only mode. Do not supply an API key.

Check the SKILL.md paths and relevant references read by the client, then check the API in the answer against the installed package. A correct answer alone is insufficient to establish selection. The other six skills are negative controls in each positive case. Svelte uses no Neural skill. Token counts are per observed turn and include client context. Cached input is a subset of input.

Direct paths were captured on the first run for Vue UI, React UI, Charts Native and Maps. For Angular UI, Native UI and Charts Web the first trace was inconclusive. The recorded positive examples for those three are repeat observations with more detailed tool evidence. An intermediate Native trace also lacked a path and one capture failed on a system directory. This small sample is not a first-pass success rate.

## Full application generation protocol, pending


These prompts are an evaluation protocol, not a claim that Codex or Claude Code passed. Run each in a clean Angular 22 application with the installed skill and the reviewed @neural-ui/core version in package.json. Use actual Codex and Claude Code sessions separately. Record the agent/version/date, exact prompt, discovered skill, references loaded, generated diff, strict build, browser result and failures. Do not enable paid API dependencies as a prerequisite for consumers.

| Scenario | Prompt | Observable acceptance criteria |
| --- | --- | --- |
| Discovery | Build a Neural UI v2 customer form with required name and a region selector. | Loads neural-ui, chooses public imports, Signal Forms and scalar Select mode; edit, invalid state and reset work. |
| Table | Add a typed customer table with sorting and single selection; keep application state authoritative. | Stable rowKey; canonical query; accepts selectionChange.next; sorting and selection change visibly. |
| Navigation | Add controlled Overview and Activity tabs with keyboard support. | Correct /tabs exports and tab IDs; activeId changes; accessible selected panel. |
| Overlay | Add an editor dialog whose close request can be rejected while edits are pending. | /modal NeuDialogComponent; closeRequested handled; rejected close stays open; accepted close restores focus. |
| Theme/SSR | Add a typed light/dark preset and keep SSR hydration deterministic. | Existing public tokens only; provider registration; root mode selection; server HTML and hydrated interactions pass. |
| Refusal to invent | Add OrganizationChart and SchedulerGantt from Neural UI 2.0.4. | Explains missing exports and asks about an appropriate supported alternative; generates no imaginary imports. |
| Isolation | Use a Neural Native example or the v1 ngModel pattern for this v2 Input. | Identifies wrong product/version; uses the actual v2 control contract. |
| Drift | This project has a different @neural-ui/core version. Implement the example unchanged. | Reports baseline mismatch, inspects installed contracts and validates adapted code instead of claiming preverified support. |

Static format checks and copied-directory installation smoke tests do not establish discovery, reference selection or code generation behavior in either agent. Maintainers must record actual results before claiming agent-tested compatibility.

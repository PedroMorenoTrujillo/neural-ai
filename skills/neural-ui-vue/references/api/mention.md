# NeuMention · Vue UI 1.0.0

`import { NeuMention } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/mention) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/mention)

## props

- `suggestionsLabel` — `string | undefined`
- `label` (required) — `string`
- `suggestions` — `readonly NeuMentionSuggestion[] | undefined`
- `disabled` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `required` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `value` — `string | undefined`

## events

- `touch` — `(() => any) | undefined`
- `update:value` — `((value: string) => any) | undefined`
- `queryChange` — `((args_0: string | null) => any) | undefined`
- `suggestionSelected` — `((args_0: NeuMentionSuggestion) => any) | undefined`

## slots

No named slots in the public declaration.

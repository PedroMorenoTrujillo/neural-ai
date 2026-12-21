# NeuPhoneInput · Vue UI 1.0.0

`import { NeuPhoneInput } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/phone-input) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/phone-input)

## props

- `defaultRegion` — `CountryCode | undefined`
- `label` — `string | undefined`
- `name` — `string | undefined`
- `hint` — `string | undefined`
- `errorMessage` — `string | undefined`
- `disabled` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `hidden` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `required` — `boolean | undefined`
- `errors` — `readonly { message?: string; }[] | undefined`
- `value` — `NeuPhoneInputValue | null | undefined`

## events

- `touch` — `(() => any) | undefined`
- `update:value` — `((value: NeuPhoneInputValue | null) => any) | undefined`

## slots

No named slots in the public declaration.

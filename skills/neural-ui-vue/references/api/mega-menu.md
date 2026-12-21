# NeuMegaMenu · Vue UI 1.0.0

`import { NeuMegaMenu } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/mega-menu) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/mega-menu)

## props

- `id` — `string | undefined`
- `items` — `readonly NeuMegaMenuItem[] | undefined`
- `orientation` — `NeuMegaMenuOrientation | undefined`
- `breakpoint` — `string | undefined`
- `scrollHeight` — `string | undefined`
- `disabled` — `boolean | undefined`
- `ariaLabel` — `string | undefined`
- `ariaLabelledBy` — `string | null | undefined`
- `menuButtonAriaLabel` — `string | undefined`
- `direction` — `NeuTextDirection | undefined`

## events

- `itemClick` — `((args_0: NeuMegaMenuItem | NeuMegaMenuLeaf) => any) | undefined`
- `mobileActiveChange` — `((args_0: boolean) => any) | undefined`

## slots

- `start` — `((props: {}) => any) | undefined`
- `item` — `(((props: { $implicit: NeuMegaMenuItem | NeuMegaMenuLeaf; index: number; level: 0 | 3; active: boolean; }) => any) & ((props: { $implicit: NeuMegaMenuItem | NeuMegaMenuLeaf; index: number; level: 0 | 3; active: boolean; }) => any) & ((props: { $implicit: NeuMegaMenuItem | NeuMegaMenuLeaf; index: number; level: 0 | 3; active: boolean; }) => any) & ((props: { $implicit: NeuMegaMenuItem | NeuMegaMenuLeaf; index: number; level: 0 | 3; active: boolean; }) => any) & ((props: { $implicit: NeuMegaMenuItem | NeuMegaMenuLeaf; index: number; level: 0 | 3; active: boolean; }) => any) & ((props: { $implicit: NeuMegaMenuItem | NeuMegaMenuLeaf; index: number; level: 0 | 3; active: boolean; }) => any) & ((props: { $implicit: NeuMegaMenuItem | NeuMegaMenuLeaf; index: number; level: 0 | 3; active: boolean; }) => any)) | undefined`
- `end` — `((props: {}) => any) | undefined`

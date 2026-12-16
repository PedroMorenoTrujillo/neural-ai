# MegaMenu · React 1.0.0

`import { MegaMenu } from "@neural-ui/react/mega-menu";`

## MegaMenu

- `start` — `ReactNode`
- `end` — `ReactNode`
- `label` (required) — `string`
- `toggleLabel` — `string | undefined`
- `id` — `string | undefined`
- `aria-labelledby` — `string | undefined`
- `items` — `readonly MegaMenuItem[] | undefined`
- `groups` — `readonly MegaMenuGroup[] | undefined`
- `orientation` — `"horizontal" | "vertical" | undefined`
- `breakpoint` — `number | undefined`
- `scrollHeight` — `string | undefined`
- `disabled` — `boolean | undefined`
- `onItemClick` — `((item: MegaMenuItem) => void) | undefined`
- `onMobileActiveChange` — `((value: boolean) => void) | undefined`

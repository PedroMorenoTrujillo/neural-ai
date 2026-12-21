# SavedViews · React 1.0.3

`import { SavedViews } from "@neural-ui/react/saved-views";`

## SavedViews

- `value` (required) — `T`
- `label` (required) — `string`
- `save` — `string | undefined`
- `onApply` (required) — `(v: T) => void`
- `views` — `readonly SavedView<T>[] | undefined`
- `defaultViews` — `readonly SavedView<T>[] | undefined`
- `onViewsChange` — `((views: readonly SavedView<T>[]) => void) | undefined`
- `onShare` — `((view: SavedView<T>) => void) | undefined`
- `removeLabel` — `string | undefined`
- `shareLabel` — `string | undefined`
- `duplicateLabel` — `string | undefined`
- `disabled` — `boolean | undefined`

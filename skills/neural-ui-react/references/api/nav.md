# Nav · React 1.0.0

`import { Nav } from "@neural-ui/react/nav";`

## Nav

- `label` (required) — `string`
- `items` (required) — `readonly NavLink[]`
- `current` — `string | undefined`
- `groups` — `readonly (NavBadge & { label: string; links: readonly (NavLink | { label: string; links: readonly NavLink[]; })[]; icon?: ReactNode; })[] | undefined`
- `collapsed` — `boolean | undefined`
- `defaultCollapsed` — `boolean | undefined`
- `onCollapsedChange` — `((collapsed: boolean) => void) | undefined`
- `collapsible` — `boolean | undefined`
- `collapseLabel` — `string | undefined`
- `expandLabel` — `string | undefined`
- `brand` — `ReactNode`
- `brandIcon` — `ReactNode`
- `footer` — `ReactNode`
- `trailingItems` — `readonly NavLink[] | undefined`

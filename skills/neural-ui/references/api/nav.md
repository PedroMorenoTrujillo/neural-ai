# @neural-ui/core/nav

Verified against @neural-ui/core@2.3.2. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuNavComponent

Selector: `neu-nav`

| Input | Required | Type |
| --- | --- | --- |
| items | no | `import("@angular/core").InputSignal<NeuNavItem[]>` |
| collapsed | no | `import("@angular/core").InputSignal<boolean \| undefined>` |
| collapsible | no | `import("@angular/core").InputSignal<boolean>` |
| ariaLabel | no | `import("@angular/core").InputSignal<string>` |
| expandLabel | no | `import("@angular/core").InputSignal<string>` |
| collapseLabel | no | `import("@angular/core").InputSignal<string>` |

| Output | Type |
| --- | --- |
| collapsedChange | `import("@angular/core").OutputEmitterRef<boolean>` |

## NeuNavItem

```typescript
export interface NeuNavItem {
    id: string;
    label: string;
    icon: NeuIconKey;
    route?: string;
    href?: string;
    children?: NeuNavItem[];
    badge?: string;
    badgeTone?: "neutral" | "success" | "warning" | "danger" | "info";
    disabled?: boolean;
    active?: boolean;
}
```

## NeuSectionNavDirective

Selector: `nav[neuSectionNav]`

| Input | Required | Type |
| --- | --- | --- |
| neuSectionNav | yes | `import("@angular/core").InputSignal<readonly string[]>` |
| sectionScrollRoot | no | `import("@angular/core").InputSignal<HTMLElement \| null>` |
| sectionOffset | no | `import("@angular/core").InputSignal<number>` |

| Output | Type |
| --- | --- |

Supported imperative members:

```typescript
readonly activeSection: import("@angular/core").Signal<string | null>;
```


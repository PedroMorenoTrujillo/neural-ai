# @neural-ui/react-native/sidebar

## NeuSidebar

export declare function NeuSidebar(props: NeuSidebarProps): import("react").JSX.Element;

import { NeuSidebar } from "@neural-ui/react-native/sidebar";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | ReactNode | no | — |
| closeLabel | string | no | 'Close navigation' |
| defaultOpen | boolean | no | — |
| defaultValue | string | no | '' |
| disabled | boolean | no | false |
| fullWidth | boolean | no | false |
| items | readonly NeuOption[] | no | [] |
| onDismissed | () => void | no | — |
| onNavigate | (id: string) => void | no | — |
| onOpenChange | (open: boolean) => void | no | — |
| onOpened | () => void | no | — |
| onValueChange | (value: string) => void | no | — |
| open | boolean | no | — |
| title | string | yes | — |
| value | string | no | — |

## NeuSidebarProps

export interface NeuSidebarProps extends PresentationProps { items?: readonly NeuOption[]; value?: string; defaultValue?: string; onValueChange?: (value: string) => void; disabled?: boolean; fullWidth?: boolean; onNavigate?: (id: string) => void; children?: ReactNode; }

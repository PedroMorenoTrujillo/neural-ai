# @neural-ui/react-native/command-palette

## NeuCommand

export interface NeuCommand { readonly id: string; readonly label: string; readonly detail?: string; readonly keywords?: readonly string[]; readonly disabled?: boolean; }

## NeuCommandPalette

export declare function NeuCommandPalette({ commands, query, defaultQuery, onQueryChange, searchLabel, placeholder, emptyLabel, onCommandAction, }: NeuCommandPaletteProps): import("react").JSX.Element;

import { NeuCommandPalette } from "@neural-ui/react-native/command-palette";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| commands | readonly NeuCommand[] | yes | — |
| defaultQuery | string | no | '' |
| emptyLabel | string | no | 'No commands found' |
| onCommandAction | (command: NeuCommand) => void | no | — |
| onQueryChange | (q: string) => void | no | — |
| placeholder | string | no | 'Type to filter' |
| query | string | no | — |
| searchLabel | string | no | 'Search commands' |

## NeuCommandPaletteProps

export interface NeuCommandPaletteProps { commands: readonly NeuCommand[]; query?: string; defaultQuery?: string; onQueryChange?: (q: string) => void; searchLabel?: string; placeholder?: string; emptyLabel?: string; onCommandAction?: (command: NeuCommand) => void; }

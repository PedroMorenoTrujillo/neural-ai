# @neural-ui/react-native/autocomplete

## NeuAutocomplete

export declare function NeuAutocomplete(props: NeuAutocompleteProps): import("react").JSX.Element;

import { NeuAutocomplete } from "@neural-ui/react-native/autocomplete";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| defaultValue | string | no | — |
| disabled | boolean | no | — |
| emptyLabel | string | no | 'No matches' |
| error | string | no | — |
| hint | string | no | — |
| invalid | boolean | no | — |
| label | string | yes | — |
| minLength | number | no | 1 |
| onTouch | () => void | no | — |
| onValueChange | (text: string) => void | no | — |
| options | readonly NeuOption[] | no | [] |
| readonly | boolean | no | — |
| required | boolean | no | — |
| requiredLabel | string | no | — |
| touched | boolean | no | — |
| value | string | no | — |

## NeuAutocompleteProps

export interface NeuAutocompleteProps extends NeuTextControlProps { options?: readonly NeuOption[]; emptyLabel?: string; minLength?: number; }

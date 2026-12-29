# @neural-ui/react-native/date-input

## NeuDateInput

export declare function NeuDateInput(props: NeuDateInputProps): import("react").JSX.Element;

import { NeuDateInput } from "@neural-ui/react-native/date-input";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| closeLabel | string | no | 'Close' |
| defaultValue | string | no | — |
| disabled | boolean | no | — |
| error | string | no | — |
| hint | string | no | — |
| invalid | boolean | no | — |
| label | string | yes | — |
| locale | string | no | 'en' |
| max | string | no | '' |
| min | string | no | '' |
| nextLabel | string | no | 'Next month' |
| nextYearLabel | string | no | 'Next year' |
| nextYearsLabel | string | no | 'Next 12 years' |
| onTouch | () => void | no | — |
| onValueChange | (text: string) => void | no | — |
| placeholder | string | no | 'Choose date' |
| previousLabel | string | no | 'Previous month' |
| previousYearLabel | string | no | 'Previous year' |
| previousYearsLabel | string | no | 'Previous 12 years' |
| readonly | boolean | no | — |
| required | boolean | no | — |
| requiredLabel | string | no | — |
| touched | boolean | no | — |
| value | string | no | — |

## NeuDateInputProps

export interface NeuDateInputProps extends NeuTextControlProps, CalendarOptions { placeholder?: string; closeLabel?: string; }

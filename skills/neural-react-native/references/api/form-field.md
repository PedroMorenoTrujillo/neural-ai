# @neural-ui/react-native/form-field

## NeuFormField

export declare function NeuFormField({ label, labelId, required, invalid, error, hint, children, }: NeuFormFieldProps): import("react").JSX.Element;

import { NeuFormField } from "@neural-ui/react-native/form-field";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | ReactNode \| ((labelId: string) => ReactNode) | no | — |
| error | string | no | — |
| hint | string | no | — |
| invalid | boolean | no | — |
| label | string | yes | — |
| labelId | string | no | — |
| required | boolean | no | — |

## NeuFormFieldProps

export interface NeuFormFieldProps { label: string; labelId?: string; required?: boolean; invalid?: boolean; error?: string; hint?: string; children?: ReactNode | ((labelId: string) => ReactNode); }

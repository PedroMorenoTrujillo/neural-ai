# @neural-ui/react-native/stepper

## NeuStepper

export declare function NeuStepper({ steps, activeStep, defaultActiveStep, onActiveStepChange, linear, completed, disabled, previousLabel, nextLabel, finishLabel, onFinished, children, }: NeuStepperProps): import("react").JSX.Element;

import { NeuStepper } from "@neural-ui/react-native/stepper";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| activeStep | number | no | — |
| children | ReactNode | no | — |
| completed | readonly string[] | no | [] |
| defaultActiveStep | number | no | 0 |
| disabled | boolean | no | false |
| finishLabel | string | no | 'Finish' |
| linear | boolean | no | false |
| nextLabel | string | no | 'Next' |
| onActiveStepChange | (index: number) => void | no | — |
| onFinished | () => void | no | — |
| previousLabel | string | no | 'Previous' |
| steps | readonly NeuOption[] | no | [] |

## NeuStepperProps

export interface NeuStepperProps { steps?: readonly NeuOption[]; activeStep?: number; defaultActiveStep?: number; onActiveStepChange?: (index: number) => void; linear?: boolean; completed?: readonly string[]; disabled?: boolean; previousLabel?: string; nextLabel?: string; finishLabel?: string; onFinished?: () => void; children?: ReactNode; }

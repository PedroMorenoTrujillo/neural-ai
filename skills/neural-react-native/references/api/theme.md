# @neural-ui/react-native/theme

## NeuTheme

export declare function NeuTheme({ scheme, tokens, children }: NeuThemeProps): import("react").JSX.Element;

import { NeuTheme } from "@neural-ui/react-native/theme";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | ReactNode | no | — |
| scheme | NeuColorScheme | no | 'system' |
| tokens | Partial<NeuTokens> | no | — |

## NeuThemeProps

export interface NeuThemeProps { scheme?: NeuColorScheme; tokens?: Partial<NeuTokens>; children?: ReactNode; }

## NeuThemeScope

export declare function NeuThemeScope({ tokens, children }: Pick<NeuThemeProps, 'tokens' | 'children'>): import("react").JSX.Element;

import { NeuThemeScope } from "@neural-ui/react-native/theme";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | ReactNode | no | — |
| tokens | Partial<NeuTokens> | no | — |

## useNeuTheme

export declare function useNeuTheme(): Readonly<NeuTokens> | null;

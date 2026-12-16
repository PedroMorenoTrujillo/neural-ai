# @neural-ui/react/phone-input

Published declarations from `dist/phone-input.d.ts`. Import via the public package path.

```ts
import { type InputProps } from './input.js';
export type PhoneCountry = {
    code: string;
    prefix: string;
    label: string;
};
export type PhoneInputProps = Omit<InputProps, 'type'> & {
    countries?: readonly PhoneCountry[];
    country?: string;
    defaultCountry?: string;
    onCountryChange?: (code: string) => void;
    countryLabel?: string;
    numberLabel?: string;
    countryName?: string;
};
export declare function PhoneInput({ countries, country, defaultCountry, onCountryChange, countryLabel, numberLabel, countryName, label, ...props }: PhoneInputProps): import("react").JSX.Element;
```

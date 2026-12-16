# @neural-ui/react/button

Published declarations from `dist/button.d.ts`. Import via the public package path.

```ts
import type { ButtonHTMLAttributes } from 'react';
export type ButtonTone = 'brand' | 'neutral' | 'danger' | 'success' | 'info' | 'warning';
export type ButtonVariant = 'solid' | 'outline' | 'ghost';
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    icon?: string;
    iconPosition?: 'start' | 'end';
    tone?: ButtonTone;
    variant?: ButtonVariant;
    size?: 'sm' | 'md' | 'lg';
    fullWidth?: boolean;
    loading?: boolean;
};
export declare const Button: import("react").ForwardRefExoticComponent<ButtonHTMLAttributes<HTMLButtonElement> & {
    icon?: string;
    iconPosition?: "start" | "end";
    tone?: ButtonTone;
    variant?: ButtonVariant;
    size?: "sm" | "md" | "lg";
    fullWidth?: boolean;
    loading?: boolean;
} & import("react").RefAttributes<HTMLButtonElement>>;
```

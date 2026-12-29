# @neural-ui/react-native/haptics

## NeuHapticFeedback

export type NeuHapticFeedback = 'press' | 'selection' | NeuHapticImpact | 'success' | 'warning' | 'error';

## NeuHapticImpact

export type NeuHapticImpact = 'light' | 'medium' | 'heavy' | 'soft' | 'rigid';

## NeuHaptics

export declare class NeuHaptics { private readonly driver; private readonly options; constructor(driver?: NeuHapticsDriver | null, options?: NeuHapticsOptions); get enabled(): boolean; private lastAt; get available(): boolean; /** True means a request was dispatched, not that hardware physically vibrated. */ play(feedback?: NeuHapticFeedback | false): boolean; }

## NeuHapticsDriver

export interface NeuHapticsDriver { available(): boolean; play(feedback: Exclude<NeuHapticFeedback, 'press'>): void | Promise<void>; }

## NeuHapticsOptions

export interface NeuHapticsOptions { /** Explicitly enabling a provider opts the application into feedback. */ enabled?: boolean; /** Coalesce rapid feedback, including continuous sliders. Defaults to 80 ms. */ minimumIntervalMs?: number; pressStyle?: NeuHapticImpact; }

## NeuHapticsProvider

export declare function NeuHapticsProvider({ children, driver, minimumIntervalMs, enabled, pressStyle, }: NeuHapticsOptions & { children?: ReactNode; driver: NeuHapticsDriver | null; }): import("react").JSX.Element;

import { NeuHapticsProvider } from "@neural-ui/react-native/haptics";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | ReactNode | no | — |
| driver | NeuHapticsDriver \| null | yes | — |
| enabled | boolean | no | true |
| minimumIntervalMs | number | no | — |
| pressStyle | NeuHapticImpact | no | — |

## NeuNativeHaptics

export interface NeuNativeHaptics { impactAsync(style: NeuHapticImpact): Promise<void>; notificationAsync(type: 'success' | 'warning' | 'error'): Promise<void>; selectionAsync(): Promise<void>; }

## nativeHapticsDriver

export declare function nativeHapticsDriver(native: NeuNativeHaptics | null): NeuHapticsDriver;

## useNeuHaptics

export declare function useNeuHaptics(): NeuHaptics;

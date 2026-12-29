# @neural-ui/react-native/foundation

## NEU_CHECK_ICON

NEU_CHECK_ICON = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m5 12 4 4 10-10\"/></svg>"

## NEU_DARK_TOKENS

NEU_DARK_TOKENS: Readonly<NeuTokens>

## NEU_LIGHT_TOKENS

NEU_LIGHT_TOKENS: Readonly<NeuTokens>

## NEU_PLUS_ICON

NEU_PLUS_ICON = "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg>"

## NeuColorScheme

export type NeuColorScheme = 'system' | 'light' | 'dark';

## NeuOption

export interface NeuOption { readonly id: string; readonly label: string; readonly description?: string; readonly disabled?: boolean; }

## NeuSize

export type NeuSize = 'sm' | 'md' | 'lg';

## NeuTokens

export interface NeuTokens { accent: string; onAccent: string; surface: string; canvas: string; text: string; muted: string; border: string; tonal: string; danger: string; success: string; warning: string; warningText: string; onWarning: string; info: string; /** Optional semantic text inks; defaults are resolved against the theme surfaces. */ accentText?: string; dangerText?: string; successText?: string; infoText?: string; radius: number; spacing: number; fontSize: number; /** Local overrides for --neu-metric-size and --neu-metric-line. */ metricSize?: number; metricLine?: number; duration: number; /** Decorative surfaces; independent of the functional control border. */ surfaceBorder?: string; divider?: string; surfaceSecondary?: string; /** Dedicated image canvas and readable control ink, independent of app scheme. */ mediaCanvas?: string; mediaText?: string; mediaBarStyle?: 'light' | 'dark'; }

## NeuTone

export type NeuTone = 'neutral' | 'brand' | 'accent' | 'success' | 'info' | 'warning' | 'danger';

## NeuVariant

export type NeuVariant = 'solid' | 'tonal' | 'outline' | 'text';

## neuContrastRatio

export declare function neuContrastRatio(foreground: string, background: string): number | undefined;

## neuTonePalette

export declare function neuTonePalette(tokens: Readonly<NeuTokens>, tone: NeuTone): { color: string; onColor: string; ink: string; tonal: string; };

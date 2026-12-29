# @neural-ui/react-native/skeleton

## NeuSkeleton

export declare function NeuSkeleton({ label, lines, variant, width, height, borderRadius, gap, lastLineWidth, animation, }: NeuSkeletonProps): import("react").JSX.Element;

import { NeuSkeleton } from "@neural-ui/react-native/skeleton";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| animation | NeuSkeletonAnimation | no | 'pulse' |
| borderRadius | number | no | 8 |
| gap | number | no | 12 |
| height | number | no | — |
| label | string | no | 'Loading' |
| lastLineWidth | number \| string | no | '65%' |
| lines | number | no | 3 |
| variant | NeuSkeletonVariant | no | 'text' |
| width | number \| string | no | — |

## NeuSkeletonAnimation

export type NeuSkeletonAnimation = 'pulse' | 'none';

## NeuSkeletonProps

export interface NeuSkeletonProps { label?: string; lines?: number; variant?: NeuSkeletonVariant; width?: number | string; height?: number; borderRadius?: number; gap?: number; lastLineWidth?: number | string; animation?: NeuSkeletonAnimation; }

## NeuSkeletonVariant

export type NeuSkeletonVariant = 'text' | 'rect' | 'circle';

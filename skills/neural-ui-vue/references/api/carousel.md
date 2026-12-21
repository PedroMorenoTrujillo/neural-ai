# NeuCarousel · Vue UI 1.0.0

`import { NeuCarousel } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/carousel) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/carousel)

## props

- `items` — `readonly T[] | undefined`
- `page` — `number | null | undefined`
- `initialPage` — `number | undefined`
- `numVisible` — `number | undefined`
- `numScroll` — `number | undefined`
- `responsiveOptions` — `readonly NeuCarouselResponsiveOption[] | undefined`
- `circular` — `boolean | undefined`
- `autoplayInterval` — `number | undefined`
- `showIndicators` — `boolean | undefined`
- `showNavigators` — `boolean | undefined`
- `orientation` — `"horizontal" | "vertical" | undefined`
- `verticalViewPortHeight` — `string | undefined`
- `ariaLabel` — `string | undefined`
- `indicatorLabel` — `string | undefined`
- `previousLabel` — `string | undefined`
- `nextLabel` — `string | undefined`
- `emptyLabel` — `string | undefined`
- `trackBy` — `((index: number, item: T) => unknown) | undefined`

## events

- `pageChange` — `((args_0: NeuCarouselPageEvent) => any) | undefined`

## slots

- `header` — `((props: {}) => any) | undefined`
- `item` — `((props: { item: T; index: number; }) => any) | undefined`
- `footer` — `((props: {}) => any) | undefined`

# Integrate Neural Charts Native

## Install and bind a chart

Configure the Angular Native Expo host and place the screen under its gesture root. Install the pinned [chart package and peers](https://charts-native.neuralui.org/docs/installation). The Core dependency is installed with the chart package.

Use `@neural-charts/native` for the component and typed inputs. The `/plan` subpath provides the pure scene planner. The `/interaction` subpath provides the selection session for projected scenes. [Component API](https://charts-native.neuralui.org/docs/api)

## Customise tooltip, labels, legend and axes

Add `NativeChartTooltipTemplate` to the screen's imports and project `<ng-template neuChartTooltip>` inside the chart. Set `tooltip.mode` to `'docked'` for this template. The implicit context is an observation. The template also exposes `shared`, `pinned`, `scrubbing`, `unit` and `locale`.

Bind `[labelFormatters]` for data labels, legend labels and X/Y labels. Return `undefined` to keep the default text. Enable the corresponding labels or legend in the chart options. Use the stable `seriesId` and `pointId` pair in `appearance.points` where the family supports per-point colours. Use the family's `appearance.series` for sector colours in pie and donut. Cartesian axis callbacks apply when that chart has the corresponding axes.

Place plot lines in `axes.x.referenceLines` or `axes.y.referenceLines` where the family supports them. The axis options type shows the supported value type and the line style exposes colour, width, dash and label text. Read the [customisation guide](https://charts-native.neuralui.org/docs/customization) before reusing options across families.

## Set heatmap colours

Set `colorAxis.scale` to a continuous scale with stops or a set of ordered value intervals. A missing value is distinct from a zero and an absent cell. Use `colorAxis.visible` for the quantitative legend. [Heatmap demos](https://charts-native.neuralui.org/charts/heatmap/basic)

## Plot angular and radial values with Stellar

Use `NativeStellarData` with `type: 'stellar'`. Bubble series use `angle`, `distance` and `size` to position and size points. Ring series use `value` to size slices. Set `radialDomain` to keep the radial scale fixed across updates, and use `layout.centerLabel` for text at the centre. [See the typed example](../examples/stellar.ts).

## Configure chart variants

| Chart | Where to configure the variant |
| --- | --- |
| Cartesian charts that support horizontal orientation | `layout.orientation` |
| Column | `appearance.xAxisLabelRotation` and `appearance.dataLabelRotation` |
| Line, spline, area and mixed | `appearance.series` entries with `dash` or `marker` |
| Pie and donut | `appearance.series` entries with `pattern` or `fillGradient` |
| Radar | `layout.polarGrid`, `layout.gapRatio` and `layout.polarBubbleRadii` |
| Mixed and meteogram | Declare independent scales in `data.axes.additionalY` and configure their presentation in `options.axes.additionalY` using the same IDs. |
| Network and packed bubble | Call `editNativeNetworkNode` to pin or release a node, or `transferNativePackedBubble` to move a point between series. Bind the returned data after a successful edit. |
| Candlestick, hollow candlestick and Heikin-Ashi | `layout.candleWidthBy` can size candles by volume. |
| Flags | `appearance.points` entries with `flagShape` |

Open the relevant example and expand its code section for the typed data and options. [Interactive chart catalog](https://charts-native.neuralui.org/docs/catalog)

## Coordinate charts and navigate levels

Use `NativeChartPanels` and `NativeChartPanelsData` for a group of supported charts. Give each panel its own ID and data. Link series visibility or X viewports explicitly where needed. Each panel keeps its own axes and units.

For a numeric or time line chart, enable its X viewport and pass its template reference to `<neu-c-navigator [chart]="chart" />`. The chart applies the selected window when the drag ends. The reset control restores the full X domain and keeps any Y zoom. [See the typed example](../examples/navigator.ts).

Use `NativeChartDrilldown` with `NativeChartDrilldownData` for hierarchical navigation. Set a root node and explicit datum-to-node links. Listen to `navigationChange` for the selected node and trail. [Component API](https://charts-native.neuralui.org/docs/api)

## 3D views

Use the family-specific `NativeChartOptions` type to check `space`. For a heatmap set `space.mode` to `matrix`. For contour data choose `surface` or `wireframe`. Leave `space` out for a flat view. Read `PlanSpaceCamera` and `PlanSpaceOptions` from `@neural-charts/native` when typing camera settings. The [heatmap screen](../examples/heatmap.ts) shows a tilted camera.

## Verify touch and accessibility

On iOS and Android, touch and hold a data mark to inspect its tooltip. Release on the chart to keep the selection. Verify the gesture in an installed app.

Check `interactionChange` and `planningError` with typed fixtures. Turn on `interaction.selectionControls` when the screen needs accessible previous, next and clear controls. Keep a text summary or data view available for comparing exact values. [Accessibility guide](https://charts-native.neuralui.org/docs/accessibility) · [Testing guide](https://charts-native.neuralui.org/docs/testing)

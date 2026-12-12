# Charts Web 1.5.1

Install with `npm install @neural-charts/web`. It includes Charts Core 0.3.1 as a dependency. The main entrypoint exports `createChart`, `ChartData`, `ChartOptions`, `planWebChart`, `describeChartData` and the export utilities.

Mount into a visible browser element with an available width. Pass a unique, stable `instanceId` and inspect the result before using the controller. The controller supports `update`, `updateOptions`, export methods and `destroy`. Destroy it when the owning view is removed. For a text or table alternative, use the data behind the chart or the `describeChartData` API.

## Live data, density and sound

- For periodic snapshots, import `createLiveChartSource` from `@neural-charts/web/live`. Pass the load signal to the transport. Render a snapshot on the ready state and keep the last valid value on errors. Start the source after mounting and destroy it during teardown.
- For large data sets, use `createLineEnvelope` for sorted X values or `createDenseScatterIndex` for points from `@neural-charts/web/density`. Keep the original data for exports and accessible tables.
- For optional audio, import `planSonification` and `createChartSonification` from `@neural-charts/web/audio`. Start playback in response to a user action.
- For financial time windows, use `createFinancialViewport` and `groupFinancialOhlcForWindow` from `@neural-charts/web/financial`. Other specialized entrypoints include `/cartesian`, `/panels` and `/drilldown`.

## 3D

Set `options.space` on a supported family. Use `matrix` for heatmaps and `volume` for columns. Scatter uses `z` for depth. Bubbles use `spatialZ` because `z` represents size. On a Web controller, use `getSpaceCamera()`, `setSpaceCamera({ rotation: 35 })` and `resetSpaceCamera()`. Omit `space` for 2D.

[Complete example](../examples/line-web.ts) · [Documentation](https://charts.neuralui.org/)

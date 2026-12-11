import { Component } from '@angular/core';
import { NativeDataChart, type NativeChartOptions, type NativeStellarData } from '@neural-charts/native';

@Component({
  selector: 'app-observation-stellar',
  imports: [NativeDataChart],
  template: '<neu-c-chart [data]="data" [options]="options" />',
})
export class ObservationStellar {
  readonly data = {
    type: 'stellar',
    radialDomain: [0, 50],
    series: [
      {
        type: 'ring',
        id: 'zones',
        name: 'Zones',
        data: [
          { id: 'north-zone', label: 'North zone', value: 1 },
          { id: 'south-zone', label: 'South zone', value: 1 },
        ],
      },
      {
        type: 'bubbles',
        id: 'stations',
        name: 'Stations',
        data: [
          { id: 'north-station', label: 'North station', angle: 30, distance: 18, size: 12 },
          { id: 'south-station', label: 'South station', angle: 220, distance: 34, size: 8 },
        ],
      },
    ],
  } as const satisfies NativeStellarData;

  readonly options = {
    layout: { centerLabel: 'Stations' },
    format: { unit: 'km' },
    tooltip: { mode: 'floating' },
  } as const satisfies NativeChartOptions<'stellar'>;
}

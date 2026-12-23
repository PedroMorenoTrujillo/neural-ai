import { Component, input, output, signal } from '@angular/core';
import { prepareMap } from '@neural-maps/web';
import { NeuralMap, type MapOptions, type PreparedMap } from '@neural-maps/angular';

const source = {
  title: 'Local districts', version: '1', url: 'local:',
  license: 'MIT', attribution: 'Fictional example'
};
const prepared = prepareMap({
  type: 'FeatureCollection',
  features: ['A', 'B'].map((id, x) => ({
    type: 'Feature', id, properties: { name: id },
    geometry: {
      type: 'Polygon',
      coordinates: [[[x, 0], [x + 1, 0], [x + 1, 1], [x, 1], [x, 0]]]
    }
  }))
}, { source });
if (prepared.status !== 'ok') throw new Error(prepared.diagnostic.message);
const districts = prepared.value;

@Component({
  selector: 'app-district-map',
  imports: [NeuralMap],
  template: `
    <neu-maps [data]="data()" [options]="settings()"
      (featureSelect)="picked.emit($event?.id ?? '')" />
  `
})
export class DistrictMap {
  readonly data = input.required<PreparedMap>();
  readonly settings = input.required<MapOptions>();
  readonly picked = output<string>();
}

@Component({
  selector: 'app-root',
  imports: [DistrictMap],
  template: `
    <app-district-map [data]="data" [settings]="settings" (picked)="selection.set($event)" />
    <output aria-live="polite">{{ selection() || '—' }}</output>
  `
})
export class App {
  readonly data = districts;
  readonly settings: MapOptions = {
    title: 'A / B', width: 640, height: 320, projection: 'equalEarth'
  };
  readonly selection = signal('');
}

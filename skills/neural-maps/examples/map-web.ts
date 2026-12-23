import { createMap, prepareMap } from '@neural-maps/web';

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

const host = document.getElementById('districts');
const status = document.getElementById('selection');
if (!host || !status) throw new Error('Missing districts or selection element');
const result = createMap(host, districts, {
  title: 'A / B', height: 320, projection: 'equalEarth'
});
if (result.status !== 'ok') throw new Error(result.diagnostic.message);
const map = result.value;
const unsubscribe = map.subscribe(event => {
  if (event.type === 'selection' && event.applied) {
    status.textContent = event.item?.id ?? '—';
  }
});
export function unmount() {
  unsubscribe();
  map.destroy();
}

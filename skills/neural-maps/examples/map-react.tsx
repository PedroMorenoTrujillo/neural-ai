import { useMemo, useRef, useState } from 'react';
import { NeuralMap, type MapHandle, type MapOptions } from '@neural-maps/react';
import { prepareMap } from '@neural-maps/web';

const source = { title: 'Local districts', version: '1', url: 'local:', license: 'MIT', attribution: 'Fictional example' };
const prepared = prepareMap({
  type: 'FeatureCollection',
  features: ['A', 'B'].map((id, x) => ({
    type: 'Feature', id, properties: { name: id },
    geometry: { type: 'Polygon', coordinates: [[[x, 0], [x + 1, 0], [x + 1, 1], [x, 1], [x, 0]]] }
  }))
}, { source });
if (prepared.status !== 'ok') throw new Error(prepared.diagnostic.message);
const districts = prepared.value;

export function App() {
  const map = useRef<MapHandle>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const options = useMemo<MapOptions>(() => ({
    title: 'A / B', height: 320, projection: 'equalEarth', selectedId,
    showControls: true, touchInteraction: 'page'
  }), [selectedId]);
  return <>
    <button onClick={() => map.current?.getController()?.resetView()}>Reset view</button>
    <NeuralMap ref={map} data={districts} options={options}
      onFeatureSelect={region => setSelectedId(region?.id ?? null)} />
    <output aria-live="polite">{selectedId ?? '—'}</output>
  </>;
}

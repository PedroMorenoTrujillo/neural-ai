import { prepareMap, planMap, lonLatToPixel } from '@neural-maps/core';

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

const plan = planMap(districts, {
  width: 640, height: 320, projection: 'equalEarth'
});
if (plan.status !== 'ok') throw new Error(plan.diagnostic.message);
export const centerA = lonLatToPixel(plan.value, [0.5, 0.5]);

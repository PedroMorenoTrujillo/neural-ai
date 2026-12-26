<script setup lang="ts">
import { computed, ref, shallowRef } from 'vue';
import { NeuralMap, type MapHandle, type MapOptions, type MapRegion } from '@neural-maps/vue';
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
const districts = shallowRef(prepared.value);
const map = shallowRef<MapHandle>();
const selectedId = ref<string | null>(null);
const options = computed<MapOptions>(() => ({
  title: 'A / B', height: 320, projection: 'equalEarth', selectedId: selectedId.value,
  showControls: true, touchInteraction: 'page'
}));
const select = (region: MapRegion | undefined) => { selectedId.value = region?.id ?? null; };
</script>

<template>
  <button @click="map?.getController()?.resetView()">Reset view</button>
  <NeuralMap ref="map" :data="districts" :options="options" :on-feature-select="select" />
  <output aria-live="polite">{{ selectedId ?? '—' }}</output>
</template>

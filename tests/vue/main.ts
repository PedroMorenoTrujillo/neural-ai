import { createApp, h } from 'vue';
import '@neural-ui/vue/style.css';
import Forms from '../../skills/neural-ui-vue/examples/forms.vue';
import Overlays from '../../skills/neural-ui-vue/examples/overlays.vue';

createApp({render:()=>h('main',[h(Forms), h(Overlays)])}).mount('#app');

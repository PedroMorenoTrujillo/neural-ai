<script setup lang="ts">
import { ref } from 'vue'
import { NeuInput, NeuCheckbox, NeuButton } from '@neural-ui/vue'

const name = ref('')
const confirmed = ref(false)
const saved = ref('')
</script>

<template>
  <form @submit.prevent="saved = name.trim()">
    <NeuInput label="Name" v-model:value="name" />
    <NeuCheckbox label="Confirm" v-model:checked="confirmed" />
    <NeuButton type="submit" :disabled="!confirmed || !name.trim()">Save</NeuButton>
    <output aria-live="polite">{{ saved }}</output>
  </form>
</template>

<script setup lang="ts">
import type { Severity } from '~/data/findings'

const props = defineProps<{ severity: Severity }>()

const cls = computed(() => `badge sev-${props.severity.toLowerCase()}`)
</script>

<template>
  <span :class="cls">{{ severity }}</span>
</template>
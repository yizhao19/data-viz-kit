<template>
  <div class="metric-card">
    <div class="metric-title">{{ title }}</div>
    <div class="metric-value">{{ formatNumber(value) }}<span v-if="unit" class="metric-unit">{{ unit }}</span></div>
    <div v-if="previous != null" class="metric-delta" :class="delta.direction">
      较上期 {{ delta.text }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { formatDelta, formatNumber } from '../utils/format'

const props = defineProps({
  title: { type: String, required: true },
  value: { type: Number, required: true },
  previous: { type: Number, default: null },
  unit: { type: String, default: '' }
})

const delta = computed(() => formatDelta(props.value, props.previous))
</script>

<style scoped>
.metric-card { padding: 16px 20px; border-radius: 12px; background: #0f172a; color: #e2e8f0; }
.metric-title { font-size: 13px; color: #94a3b8; }
.metric-value { font-size: 28px; font-weight: 700; margin: 6px 0; }
.metric-unit { font-size: 13px; font-weight: 400; color: #94a3b8; margin-left: 4px; }
.metric-delta { font-size: 12px; }
.metric-delta.up { color: #34d399; }
.metric-delta.down { color: #f87171; }
.metric-delta.flat { color: #94a3b8; }
</style>

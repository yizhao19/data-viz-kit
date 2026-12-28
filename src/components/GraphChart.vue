<template>
  <div ref="chartRef" class="chart" :style="{ height }"></div>
</template>

<script setup>
import { useChart } from '../composables/useChart'

const props = defineProps({
  title: { type: String, default: '' },
  // nodes: [{ id, name, value? }]，links: [{ source, target }]
  nodes: { type: Array, required: true },
  links: { type: Array, required: true },
  height: { type: String, default: '360px' }
})

const { chartRef } = useChart(() => ({
  title: { text: props.title, textStyle: { fontSize: 14 } },
  tooltip: {},
  series: [{
    type: 'graph',
    layout: 'force',
    roam: true,
    label: { show: true, position: 'right' },
    force: { repulsion: 160 },
    data: props.nodes.map((n) => ({ id: n.id, name: n.name, value: n.value, symbolSize: 18 + (n.value || 0) })),
    links: props.links
  }]
}))
</script>

<style scoped>
.chart { width: 100%; }
</style>

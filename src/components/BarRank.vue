<template>
  <div ref="chartRef" class="chart" :style="{ height }"></div>
</template>

<script setup>
import { computed } from 'vue'
import { useChart } from '../composables/useChart'

const props = defineProps({
  title: { type: String, default: '' },
  // items: [{ name, value }]，组件内部按 value 降序并截取 topN
  items: { type: Array, required: true },
  topN: { type: Number, default: 10 },
  height: { type: String, default: '320px' }
})

const ranked = computed(() =>
  [...props.items].sort((a, b) => b.value - a.value).slice(0, props.topN).reverse()
)

const { chartRef } = useChart(() => ({
  title: { text: props.title, textStyle: { fontSize: 14 } },
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  grid: { left: 96, right: 32, top: 48, bottom: 24 },
  xAxis: { type: 'value' },
  yAxis: { type: 'category', data: ranked.value.map((i) => i.name) },
  series: [{
    type: 'bar',
    data: ranked.value.map((i) => i.value),
    itemStyle: { borderRadius: [0, 6, 6, 0], color: '#38bdf8' },
    label: { show: true, position: 'right' }
  }]
}))
</script>

<style scoped>
.chart { width: 100%; }
</style>

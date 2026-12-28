<template>
  <div ref="chartRef" class="chart" :style="{ height }"></div>
</template>

<script setup>
import { useChart } from '../composables/useChart'

const props = defineProps({
  title: { type: String, default: '' },
  // series: [{ name, data: number[] }]，与 categories 等长
  categories: { type: Array, required: true },
  series: { type: Array, required: true },
  height: { type: String, default: '320px' }
})

const { chartRef } = useChart(() => ({
  title: { text: props.title, textStyle: { fontSize: 14 } },
  tooltip: { trigger: 'axis' },
  legend: { top: 24 },
  grid: { left: 48, right: 24, top: 64, bottom: 32 },
  xAxis: { type: 'category', data: props.categories, boundaryGap: false },
  yAxis: { type: 'value' },
  series: props.series.map((s) => ({
    name: s.name,
    type: 'line',
    smooth: true,
    areaStyle: { opacity: 0.12 },
    data: s.data
  }))
}))
</script>

<style scoped>
.chart { width: 100%; }
</style>

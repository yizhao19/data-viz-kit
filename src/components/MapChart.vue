<template>
  <div ref="chartRef" class="chart" :style="{ height }"></div>
</template>

<script setup>
import * as echarts from 'echarts'
import { useChart } from '../composables/useChart'

const props = defineProps({
  title: { type: String, default: '' },
  // 使用前需注册地图：echarts.registerMap('china', geoJson)，见 README
  mapName: { type: String, default: 'china' },
  // data: [{ name: '江苏', value: 123 }]
  data: { type: Array, required: true },
  height: { type: String, default: '420px' }
})

const { chartRef } = useChart(() => ({
  title: { text: props.title, textStyle: { fontSize: 14 } },
  tooltip: { trigger: 'item' },
  visualMap: {
    min: 0,
    max: Math.max(...props.data.map((d) => d.value), 1),
    calculable: true,
    inRange: { color: ['#e0f2fe', '#38bdf8', '#0369a1'] }
  },
  series: [{ type: 'map', map: props.mapName, roam: true, data: props.data }]
}))
</script>

<style scoped>
.chart { width: 100%; }
</style>

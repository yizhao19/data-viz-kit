import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import * as echarts from 'echarts'

/**
 * ECharts 生命周期封装：初始化、option 响应式更新、容器尺寸自适应、卸载销毁。
 * 用法：const { chartRef } = useChart(() => option)
 */
export function useChart(getOption) {
  const chartRef = ref(null)
  let chart = null
  let resizeObserver = null

  onMounted(() => {
    chart = echarts.init(chartRef.value)
    chart.setOption(getOption())
    resizeObserver = new ResizeObserver(() => chart?.resize())
    resizeObserver.observe(chartRef.value)
  })

  watch(getOption, (option) => chart?.setOption(option, true), { deep: true })

  onBeforeUnmount(() => {
    resizeObserver?.disconnect()
    chart?.dispose()
    chart = null
  })

  return { chartRef }
}

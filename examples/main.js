import { createApp, h } from 'vue'
import { MetricCard, TrendChart, BarRank } from '../src/index.js'

// 示例数据模拟指标接口返回：{ categories, series } 与 [{ name, value }]
const app = {
  render() {
    return h('div', { style: 'max-width:960px;margin:24px auto;font-family:sans-serif' }, [
      h('h2', 'data-viz-kit 示例'),
      h('div', { style: 'display:grid;grid-template-columns:repeat(3,1fr);gap:16px' }, [
        h(MetricCard, { title: '今日访问量', value: 128540, previous: 112300 }),
        h(MetricCard, { title: '活跃用户', value: 8632, previous: 9100 }),
        h(MetricCard, { title: '转化率', value: 4.6, previous: 4.1, unit: '%' })
      ]),
      h(TrendChart, {
        title: '近 7 日访问趋势',
        categories: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
        series: [
          { name: '访问量', data: [8200, 9320, 9010, 9340, 12900, 13300, 12850] },
          { name: '活跃用户', data: [3200, 3800, 3600, 3900, 5200, 5600, 5400] }
        ]
      }),
      h(BarRank, {
        title: '热门页面 Top 5',
        topN: 5,
        items: [
          { name: '首页', value: 45200 },
          { name: '项目列表', value: 31800 },
          { name: '文档', value: 26400 },
          { name: '博客', value: 18900 },
          { name: '关于', value: 7200 }
        ]
      })
    ])
  }
}

createApp(app).mount('#app')

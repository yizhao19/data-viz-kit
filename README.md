# data-viz-kit

> Vue 3 + ECharts 数据可视化组件封装：指标卡、趋势图、排行榜，配统一的指标接口约定，拿来就能拼数据大屏。

![预览](docs/preview.svg)

![Vue](https://img.shields.io/badge/Vue-3.5-42b883?style=flat-square)
![ECharts](https://img.shields.io/badge/ECharts-5.5-aa344d?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## 业务场景

**问题**：运营/数据大屏反复开发指标卡、趋势图、排行榜，口径不一、环比算法各写各的，图表在窗口缩放时还容易变形或内存泄漏。

**方案**：Vue 3 + ECharts 组件库：指标卡（万/亿缩写、环比涨跌）、趋势图、排行榜、地图、关系图，统一指标接口约定与暗色大屏主题；useChart 统一处理初始化、响应式更新与销毁。

**效果**：新大屏拼组件 + 对接口即可；与 spring-vue-starter 的指标接口有联调示例，格式化工具带单元测试。

## 为什么需要它

数据大屏的重复劳动很集中：每个图表都要写初始化、resize、销毁，每个指标都要写格式化和环比。
这个库把它们封装成三个组件 + 一个组合式函数，并约定好后端指标接口的数据形状，前后端对齐一次即可。

## 组件

| 组件 | 用途 | 关键 Props |
|---|---|---|
| `MetricCard` | 指标卡：数值格式化 + 较上期环比涨跌着色 | `title` `value` `previous` `unit` |
| `TrendChart` | 多序列趋势折线图（平滑 + 面积填充） | `categories` `series: [{name, data}]` |
| `BarRank` | 横向排行榜，内部自动排序截取 TopN | `items: [{name, value}]` `topN` |
| `useChart` | ECharts 生命周期封装：初始化、响应式更新、自适应、销毁 | `useChart(() => option)` |

## 指标接口约定

后端按以下形状返回，前端组件直接消费：

```jsonc
// GET /api/metrics/overview
{ "title": "今日访问量", "value": 128540, "previous": 112300 }

// GET /api/metrics/trend?days=7
{ "categories": ["周一", "周二"], "series": [{ "name": "访问量", "data": [8200, 9320] }] }

// GET /api/metrics/rank
[{ "name": "首页", "value": 45200 }, { "name": "项目列表", "value": 31800 }]
```

## 快速开始

```vue
<script setup>
import { MetricCard, TrendChart, BarRank } from 'data-viz-kit'
</script>

<template>
  <MetricCard title="今日访问量" :value="128540" :previous="112300" />
  <TrendChart title="访问趋势" :categories="days" :series="series" />
  <BarRank title="热门页面" :items="pages" :top-n="5" />
</template>
```

## 运行示例与测试

```bash
npm install
npm run dev    # 示例大屏 http://localhost:5174
npm test       # 格式化工具单元测试
npm run build  # 构建示例
```

## 路线图

- [x] 指标卡、趋势图、排行榜、格式化工具、示例大屏
- [x] 暗色大屏主题与配色规范
- [x] 地图与关系图组件
- [x] 与 spring-vue-starter 的指标接口联调示例

## License

[MIT](LICENSE)

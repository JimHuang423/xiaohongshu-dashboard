# 设计规范（Apple 风格）

## 设计原则

参考苹果官网/iOS 的设计语言：简洁、大量留白、克制的配色、清晰的层级和排版，不需要花哨的装饰。

## 配色方案

使用 Tailwind CSS 自定义 `apple` 色板：

| Token | 色值 | 用途 |
|---|---|---|
| `apple-bg` | `#F5F5F7` | 页面主背景 |
| `apple-card` | `#FFFFFF` | 卡片、表格行背景 |
| `apple-promoted` | `#FFF8E7` | 薯条笔记行背景（暖黄） |
| `apple-promoted-hover` | `#FFF0CC` | 薯条笔记行 hover |
| `apple-primary` | `#1D1D1F` | 标题、正文主色 |
| `apple-secondary` | `#86868B` | 辅助文字、标签 |
| `apple-tertiary` | `#AEAEB2` | 占位符、禁用态 |
| `apple-accent` | `#0071E3` | 链接、选中态、图表柱（自然流量） |
| `apple-accent-hover` | `#0060C0` | 按钮 hover |
| `apple-warning` | `#FF9F0A` | 薯条标记色、图表柱（薯条） |
| `apple-divider` | `#D2D2D7` | 分割线、边框 |

## 排版层级

| 用途 | Tailwind Class | 实际规格 |
|---|---|---|
| 页面标题 | `text-2xl font-semibold` | 24px, weight 600 |
| 区块标题 | `text-xl font-semibold` | 20px, weight 600 |
| KPI 数值 | `text-4xl font-bold` | 36px, weight 700 |
| KPI 标签 | `text-xs text-apple-secondary` | 12px, weight 500, 大写 |
| 表格表头 | `text-xs font-semibold tracking-wider` | 12px, weight 600 |
| 表格内容 | `text-sm` | 14px, weight 400 |
| 正文内容 | `text-sm leading-relaxed` | 14px, 行高 1.625 |
| 标签徽章 | `text-xs font-medium` | 12px, weight 500 |

### 字体栈

```
font-family: -apple-system, BlinkMacSystemFont,
             'SF Pro Display', 'SF Pro Text',
             'Helvetica Neue', 'PingFang SC',
             'Microsoft YaHei', sans-serif;
```

## 空间规则

| 元素 | 规则 |
|---|---|
| 最大内容宽度 | `max-w-7xl` (1280px)，居中 |
| 页面水平边距 | `px-4` (16px) mobile, `px-6` (24px) tablet, `px-8` (32px) desktop |
| 卡片 padding | `p-6` (24px) |
| 卡片间距 | `gap-4` (16px) |
| 区块间距 | `space-y-8` (32px) |

## 圆角与阴影

| 元素 | 圆角 | 阴影 |
|---|---|---|
| 指标卡片 | `rounded-xl` | `shadow-sm` |
| 面板容器 | `rounded-2xl` | `shadow-sm` |
| 表格容器 | `rounded-xl` | `shadow-sm` |
| 详情面板（桌面） | `rounded-l-2xl` | `shadow-lg` |
| 详情面板（移动端） | `rounded-t-2xl` | `shadow-lg` |
| 标签徽章 | `rounded-full` | 无 |
| 过滤按钮 | `rounded-lg` | 无 |

## 响应式断点

| 断点 | 宽度 | 布局行为 |
|---|---|---|
| base | < 768px | 指标卡片单列、表格横向滚动、详情底部 Sheet |
| `md` | ≥ 768px | 指标卡片双列、详情右侧面板 |
| `lg` | ≥ 1024px | 指标卡片三列 |

## 交互规范

### 薯条笔记标记
- 浅黄色底色 (`bg-apple-promoted`)
- 左侧橙色细边条 (`border-l-2 border-apple-warning`)
- 标题旁橙色小徽章标注 "薯条"
- hover 时底色加深 (`hover:bg-apple-promoted-hover`)

### 列头排序
- 点击列头切换：升序 → 降序 → 默认
- 当前排序列头显示 ▲ (asc) 或 ▼ (desc) 箭头
- 可排序列头 hover 时文字变蓝

### 筛选与过滤
- 三层下拉框（流量类型 / 内容结构 / 内容主题），横向排列，每个选项标注篇数如「清单体(16)」
- 三个下拉框同时生效（AND 关系），总览看板和笔记明细表各自独立
- 下拉框按钮样式：`bg-gray-100 rounded-lg px-3 py-1.5 text-xs`，选中项蓝色高亮
- 下拉菜单：白色圆角阴影面板，最大高度 300px 可滚动
- 点击外部自动关闭

### 笔记详情面板
- 桌面端：从右侧滑入的固定面板，宽度 420px，带半透明遮罩
- 移动端：从底部滑入的 Sheet，占屏幕 80% 高度
- 关闭方式：点击遮罩 / 点击 X 按钮 / 按 ESC 键

### 柱状图
- X 轴：publish_date 从早到晚
- Y 轴：impressions 曝光量
- 自然流量柱：`#0071E3` (蓝色)
- 薯条笔记柱：`#FF9F0A` (橙色)
- Tooltip 显示：笔记标题 + 曝光量
- 点击柱子 → 打开对应笔记详情

### 指标卡片
- hover 时微微上浮（`transition-transform hover:-translate-y-0.5`）
- 阴影加深（`hover:shadow-md`）

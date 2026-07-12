# 变更日志

## 2026-07-08 — Bug 修复 + 优化

### Bug #1：柱状图点击柱子无法打开笔记详情

- **现象**：在总览看板的柱状图中，点击任意一根柱子（笔记），没有反应，无法查看该笔记的完整文案内容
- **原因**：Recharts v3 中 `Bar` 组件的 `onClick` 回调收到的是 `BarRectangleItem` 类型，原始数据存放在 `payload` 属性中（`data.payload.id`），而不是直接在顶层（`data.id`）。之前的代码错误地从顶层读取 id，导致获取不到笔记编号
- **修复**：[ImpressionsChart.tsx](src/components/overview/ImpressionsChart.tsx) — `onClick` 从 `BarChart` 移至 `Bar` 组件，改为 `data.payload.id` 路径读取
- **影响文件**：`src/components/overview/ImpressionsChart.tsx`

---

### Bug #2：双击调整列宽时误触发列排序

- **现象**：在笔记明细表中，双击列头右侧的拖拽手柄来自动适配列宽时，列排序也被同时触发了
- **原因**：双击事件包含两次单击。第一次单击事件冒泡到了父级 `<th>` 元素的 `onClick` 排序处理器。虽然 `onDoubleClick` 中调用了 `e.stopPropagation()`，但第一次单击的 `click` 事件没有被阻止
- **修复**：[TableHeader.tsx](src/components/table/TableHeader.tsx) — 拖拽手柄 `div` 上增加 `onClick={(e) => e.stopPropagation()}`，阻止单击事件冒泡到列头
- **影响文件**：`src/components/table/TableHeader.tsx`

---

### Bug #3：全选列时高亮颜色不明显

- **现象**：点击左上角 ⊞ 按钮进入全选状态后，列标题和角标的背景色几乎看不见（显示为白色），用户无法判断是否处于全选模式
- **原因**：Tailwind 透明度等级过低 — 角标 `bg-apple-accent/10`（10% 不透明度）、列标题 `bg-apple-accent/8`（8% 不透明度），在白色背景上几乎不可见
- **修复**：[TableHeader.tsx](src/components/table/TableHeader.tsx)
  - 角标按钮：`/10` → `/20` 不透明度 + 蓝色光环边框 (`ring-1 ring-inset ring-apple-accent/30`)
  - 列标题：`/8` → `/15` 不透明度 + 蓝色底边线 (`border-b-2 border-b-apple-accent/40`)
- **影响文件**：`src/components/table/TableHeader.tsx`

---

### 优化 #1：Excel 风格全选 + 一键适配所有列宽

- **背景**：之前的"一键适配列宽"是一个独立按钮，放在表格工具栏中。用户反馈这不应该是独立的功能按钮，而应该像 Excel 一样，通过交互手势完成
- **实现**：
  1. 表头左上角增加 ⊞ 全选角标按钮，点击切换全选模式
  2. 全选模式下，列标题显示蓝色高亮底色 + 底边线
  3. 全选模式下双击**任意**列的拖拽手柄 → 一次性适配**所有**列的宽度
  4. 非全选模式下双击 → 仅适配当前列（单列行为不变）
  5. 适配完成后自动退出全选模式
  6. 移除了独立的"一键适配列宽"按钮
- **影响文件**：
  - `src/hooks/useColumnResize.ts` — 新增 `selectAll` 状态 + `toggleSelectAll` + 修改双击逻辑
  - `src/components/table/TableHeader.tsx` — 新增 ⊞ 角标 + 全选高亮
  - `src/components/table/NotesTable.tsx` — 传递全选状态、移除按钮
  - `src/components/table/TableRow.tsx` — 新增角标占位单元格（保持表头/表身对齐）

---

### 优化 #2：列宽自适配纳入列标题宽度

- **背景**：双击拖拽手柄自动适配列宽时，只测量了该列数据内容的宽度，忽略了列标题文字本身的宽度。当列标题比数据内容长时，标题会被截断
- **修复**：[useColumnResize.ts](src/hooks/useColumnResize.ts) — `getAutoFitWidth()` 函数增加列标签文字的测量（12px 字重），取 max(标题宽度, 所有内容宽度中的最大值)
- **影响文件**：`src/hooks/useColumnResize.ts`

---

### 优化 #3：搭建自动化测试框架

- **背景**：此前缺少自动化测试，每次修改后需要人工逐项验证功能是否正常
- **实现**：
  - 搭建 Vitest + React Testing Library + jsdom 测试环境
  - 编写 6 个测试文件、23 个测试用例
  - 测试覆盖：格式化函数、数据过滤 Hook、排序 Hook、列宽适配 Hook、UI 组件
  - 新增命令：`npm test`（运行全部）、`npm test:watch`（监听模式）
- **测试清单**：
  | 文件 | 用例 | 覆盖内容 |
  |---|---|---|
  | `src/utils/format.test.ts` | 6 | 数字千分位、百分号、中文日期、时长格式化 |
  | `src/hooks/useFilteredNotes.test.ts` | 4 | 全部笔记 / 自然流量 / 仅薯条 / 空数组 |
  | `src/hooks/useSortable.test.ts` | 5 | 升序 / 降序 / 取消排序 / 日期排序 |
  | `src/hooks/useColumnResize.test.ts` | 4 | 全选切换 / 全选双击适配全部 / 非全选单列适配 |
  | `src/components/shared/FilterToggle.test.tsx` | 3 | 渲染 / 选中态 / 点击回调 |
  | `src/components/detail/TagBadge.test.tsx` | 1 | 标签名渲染 |
- **影响文件**：
  - `vitest.config.ts` — 测试配置
  - `src/test/setup.ts` — 测试环境初始化
  - `package.json` — 新增 `test` 和 `test:watch` 脚本
  - 6 个测试文件（见上表）

---

## 2026-07-09 — Bug 修复

### Bug #4：详情面板长文案无法滚动查看完整内容

- **现象**：在 Netlify 上点击柱状图打开笔记详情面板后，长笔记的文案正文被截断，无法滚动查看剩余内容
- **原因**：关闭按钮使用 `sticky top-0` 定位在 `fixed + overflow-y-auto` 容器内，部分浏览器（尤其是移动端 WebKit）对 `position: sticky` 在 `overflow: auto` 父容器中的支持存在兼容性问题，导致 `overflow-y-auto` 失效，内容无法正常滚动
- **修复**：[NoteDetail.tsx](src/components/detail/NoteDetail.tsx)
  - 关闭按钮改为 `absolute top-0 right-0` 定位（不参与滚动流）
  - 内容区独立包裹在 `h-full overflow-y-auto overscroll-contain` 容器中
  - 增加 `pt-14`（56px）顶部留白避让关闭按钮
  - 底部留白从 `pb-8` 增至 `pb-10`（40px）
  - 新增 `break-words` 防止超长单词撑破面板宽度
- **影响文件**：`src/components/detail/NoteDetail.tsx`

---

### 优化 #4：总览指标扩容 + 柱状图 Tooltip 增强

- **背景**：总览看板最初只有 3 个指标（曝光/观看/互动率），柱状图 tooltip 也只显示曝光，无法满足全面的数据复盘需求
- **实现**：
  1. 总览看板新增 5 个汇总指标卡片 — 累计点赞、累计收藏、累计评论、累计转发、累计涨粉，排在原有 3 个下方，共 8 个指标分三行展示
  2. 柱状图 tooltip 从仅显示「曝光」扩展为 7 项：曝光、观看、点赞、收藏、评论、转发、涨粉，使用自定义 Tooltip 组件以左标签右数值的表格形式展示
  3. 纵轴仍仅展示曝光量，柱状图本身不变
- **影响文件**：
  - `src/components/overview/OverviewPanel.tsx` — 新增 5 个指标卡片
  - `src/components/overview/ImpressionsChart.tsx` — 自定义 Tooltip + chartData 扩展

---

### 优化 #5：总览布局精简 + 表格导出 Excel/CSV

- **背景**：
  1. 总览占屏幕 80%，需要滚动才能看到柱状图；新增的"转发/涨粉"指标价值有限
  2. 笔记明细表缺少导出功能，无法在 Excel 中进一步分析
- **实现**：
  1. 删除「累计转发」「累计涨粉」指标卡片（柱状图 tooltip 不变）
  2. 「累计点赞/收藏/评论」改为小字模式（`text-2xl`、`p-3.5`），与核心指标形成视觉层级，节省纵向空间 → 总览 + 柱状图可在一屏内显示
  3. 笔记明细表工具栏新增「导出」下拉按钮，支持 **Excel (.xlsx)** 和 **CSV (.csv)** 两种格式
  4. 导出内容为当前过滤 + 排序后的表格数据，列头与表格一致
- **影响文件**：
  - `src/components/overview/OverviewPanel.tsx` — 精简指标 + 小字模式 + 间距压缩
  - `src/components/overview/MetricCard.tsx` — 新增 `small` prop
  - `src/components/table/NotesTable.tsx` — 导出下拉按钮
  - `src/utils/exportData.ts` — Excel/CSV 导出逻辑（新增）
  - `src/utils/formatValue.ts` — 单元格纯文本转换（新增）

---

## 2026-07-10 — 新功能：内容结构 × 内容主题 双维度分类

### 功能概述

新增「内容结构」（笔记的呈现形式）和「内容主题」（笔记的创作方向）两个独立分类维度。数据通过后台 CSV 维护，前端通过三层下拉框叠加筛选，笔记明细表新增两列展示分类。

### 数据层

- **分类字典表** `category_dictionary`：10 条初始数据（5 结构 + 5 主题），通过 `数据字典.csv` 维护，支持软删除（`expiry_date`）
- **笔记新字段**：`content_structure_code`、`content_theme_code`、`theme_note`（混合分类备注）
- 22 篇笔记通过 `笔记分类映射.csv` 完成分类更新
- Init 脚本支持 4 个 CSV 文件联合解析

### UI 改造

- **总览看板**：原三按钮 FilterToggle → 三个 FilterDropdown（流量类型 / 内容结构 / 内容主题），三层 AND 叠加筛选
- **笔记明细表**：新增「内容结构」「内容主题」两列（显示字典中文名，可排序），工具栏同样三层下拉框
- 混合体/混合主题笔记的备注列追加 `theme_note` 说明
- 每个下拉选项标注全量篇数（如「清单体(16)」）

### 影响文件

- `src/types/index.ts` — 新增 CategoryDictionary、FilterState；Note/Dataset 扩展
- `scripts/init-data.ts` — 解析 4 个 CSV 文件
- `src/hooks/useNotes.ts` — 新增字典查找函数
- `src/hooks/useFilteredNotes.ts` — 重写为三层 AND 过滤
- `src/utils/constants.ts` — COLUMN_DEFS 新增两列
- `src/components/shared/FilterDropdown.tsx` — 新建
- `src/components/overview/OverviewPanel.tsx` — FilterToggle → 3 个 FilterDropdown
- `src/components/table/NotesTable.tsx` — 同上 + 新列
- `src/components/table/TableRow.tsx` — 新列 + 混合备注支持
- `src/App.tsx` — PromotedFilter → FilterState

---

### 优化 #6：柱状图纵轴指标切换

- **背景**：柱状图纵轴固定展示曝光量，用户希望按不同指标维度对比各篇笔记
- **实现**：
  - 图表右上角新增 6 选项切换器：曝光量 / 阅读量 / 点赞数 / 收藏数 / 评论量 / 互动率
  - 切换后纵轴、标题、Y 轴格式化（千分位 vs 百分比）联动更新
  - 互动率使用 `%`，其余使用千分位数字
  - Tooltip 保持全部 7 项指标不变
- **影响文件**：`src/components/overview/ImpressionsChart.tsx`

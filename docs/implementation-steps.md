# 分阶段执行步骤

> 原则：每阶段不超过 3-4 个文件，完成一个阶段、验证可用后再进入下一阶段。

## Phase 0：项目脚手架 + 文档体系

**产出**：可启动的空项目 + 完整文档体系 + CSV 模板

- [x] 0.1 - `npm create vite@latest` 初始化 React + TS 项目
- [x] 0.2 - 安装全部依赖
- [x] 0.3 - 配置 Tailwind（含 Apple 色板）、PostCSS、Vite（`base: './'`）
- [x] 0.4 - 配置 TypeScript（`resolveJsonModule: true`）
- [x] 0.5 - 创建 `src/index.css`（Tailwind 指令 + 字体栈）
- [x] 0.6 - 创建 `docs/requirements.md`
- [x] 0.7 - 创建 `docs/tech-spec.md`
- [x] 0.8 - 创建 `docs/design-spec.md`
- [x] 0.9 - 创建 `docs/implementation-steps.md`
- [x] 0.10 - 创建 `data/notes.csv` 模板
- [x] 0.11 - 创建 `CLAUDE.md`
- [x] 0.12 - 创建 `dev-logs/` + 首日日志
- [x] 0.13 - `npm run dev` 验证项目可启动

**检查点**：`npm run dev` 打开浏览器看到页面标题，Tailwind 样式生效。

---

## Phase 1：数据层

**产出**：类型定义 + 工具函数 + 可运行的 init 脚本 + 示例 JSON

- [x] 1.1 - 创建 `src/types/index.ts`
- [x] 1.2 - 创建 `src/utils/format.ts`
- [x] 1.3 - 创建 `src/utils/constants.ts`
- [x] 1.4 - 创建 `scripts/init-data.ts`
- [x] 1.5 - CSV 填入示例数据，运行 init 脚本生成 db.json
- [x] 1.6 - 创建 `src/hooks/useNotes.ts`
- [x] 1.7 - 创建 `src/hooks/useFilteredNotes.ts` + `src/hooks/useSortable.ts`

**检查点**：`console.log(db)` 确认数据正确加载，hooks 返回预期值。

---

## Phase 2：布局框架 + 共享组件

**产出**：页面框架可切换 Tab + 共享组件就绪

- [x] 2.1 - 创建 `FilterToggle.tsx`
- [x] 2.2 - 创建 `EmptyState.tsx`
- [x] 2.3 - 创建 `Header.tsx`
- [x] 2.4 - 创建 `TabBar.tsx`
- [x] 2.5 - 创建 `AppShell.tsx`
- [x] 2.6 - 编写 `App.tsx`（状态管理）

**检查点**：Header + TabBar 可见，点击 Tab 切换显示占位内容。

---

## Phase 3：总览看板

**产出**：指标卡片 + 柱状图 + 薯条过滤

- [x] 3.1 - 创建 `MetricCard.tsx`
- [x] 3.2 - 创建 `ImpressionsChart.tsx`
- [x] 3.3 - 创建 `OverviewPanel.tsx`
- [x] 3.4 - 接入 `App.tsx`

**检查点**：总览 Tab 显示 KPI 卡片 + 柱状图，过滤开关生效。

---

## Phase 4：笔记明细表

**产出**：可排序 + 薯条标记 + 过滤的表格

- [x] 4.1 - 创建 `SortIndicator.tsx`
- [x] 4.2 - 创建 `TableHeader.tsx`
- [x] 4.3 - 创建 `TableRow.tsx`
- [x] 4.4 - 创建 `NotesTable.tsx`
- [x] 4.5 - 接入 `App.tsx`

**检查点**：表格 Tab 显示所有笔记，排序/过滤正常，薯条行标记明显。

---

## Phase 5：笔记详情

**产出**：右侧面板/底部 Sheet 展示笔记详情

- [x] 5.1 - 创建 `TagBadge.tsx`
- [x] 5.2 - 创建 `NoteDetail.tsx`
- [x] 5.3 - 接入 `App.tsx`（表格行/图表柱 → 详情）

**检查点**：点击笔记 → 右侧面板展示标题、正文、标签。

---

## Phase 6：打磨 + 部署

**产出**：可交付的完整产品

- [x] 6.1 - UI 细节打磨（间距、hover、过渡动画）
- [x] 6.2 - 响应式测试（375px / 768px / 1440px）
- [x] 6.3 - 边界情况处理（空数据、单条数据、超长文本）
- [x] 6.4 - `npm run build` → `npx vite preview` 验证
- [x] 6.5 - `file://` 直接打开 `dist/index.html` 验证
- [x] 6.6 - 创建 `netlify.toml`
- [x] 6.7 - 部署到 Netlify + 验证
- [x] 6.8 - 更新 `dev-logs/` 记录上线

**检查点**：所有验证通过，Netlify 可访问。

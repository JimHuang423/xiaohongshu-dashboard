# 技术规范

## 技术栈

| 层面 | 选择 | 版本 |
|---|---|---|
| 框架 | React | 19.x |
| 语言 | TypeScript | 5.x |
| 构建工具 | Vite | 8.x |
| 样式方案 | Tailwind CSS | 3.x |
| 图表库 | Recharts | 3.x |
| CSV 解析 | papaparse | 5.x |
| Excel 导出 | xlsx | 0.18 |
| 脚本运行 | tsx | 4.x |
| 测试框架 | Vitest + Testing Library | 4.x |
| 部署 | Netlify | — |
| 版本管理 | GitHub | — |

## 选型理由

- **React + TypeScript**：组件化开发，类型安全，生态成熟
- **Vite**：开发服务器快速启动，HMR 即时热更新，原生支持 JSON import，输出纯静态文件
- **Tailwind CSS**：原子化 CSS，快速构建一致的 UI，通过配置文件实现设计系统
- **Recharts**：React 原生图表库，声明式 API，柱状图支持好
- **papaparse**：成熟稳定的 CSV 解析库，TypeScript 类型支持好
- **tsx**：直接运行 TypeScript 脚本，无需额外编译步骤
- **静态 JSON**：数据通过 `import` 内嵌到 JS bundle，无需运行时 fetch

## 项目结构

```
小红书运营看板/
├── CLAUDE.md
├── index.html
├── package.json
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── vite.config.ts                # base: './' 用于 file:// 支持
├── tailwind.config.ts            # Apple 色板扩展
├── postcss.config.js
├── netlify.toml                  # Netlify 部署配置
│
├── docs/                         # 项目标准文档
├── dev-logs/                     # 开发日志
├── data/notes.csv                # 用户数据（CSV）
├── scripts/init-data.ts          # CSV → JSON 转换脚本
│
└── src/
    ├── main.tsx                  # React 入口
    ├── App.tsx                   # 根组件（状态管理中心）
    ├── index.css                 # Tailwind 指令 + 全局样式
    ├── types/index.ts            # TypeScript 类型定义
    ├── data/db.json              # 生成的 JSON 数据
    ├── utils/                    # 工具函数
    ├── hooks/                    # 自定义 Hooks
    └── components/               # UI 组件
        ├── layout/               # 布局组件
        ├── overview/             # 总览看板
        ├── table/                # 笔记明细表
        ├── detail/               # 笔记详情
        └── shared/               # 共享组件
```

## 数据架构

### 数据流

```
notes_metrics.csv + notes_content.csv + 数据字典.csv + 笔记分类映射.csv
                    ↓ init-data.ts
                db.json (4表合一)
                    ↓ import
              React → 组件渲染
```

- JSON 文件通过 `import` 直接打包进 JS bundle
- 所有数据操作（排序、过滤、聚合）在客户端内存完成
- 无需后端 API，无需数据库服务器
- 分类字典通过 CSV 维护（编辑 CSV → 运行 init 脚本 → 重建 JSON），支持软删除

### 核心类型

```typescript
interface Note {
  id: string;
  title: string;
  publish_date: string;
  impressions: number;
  views: number;
  click_rate: number;
  engagement_rate: number;
  likes: number;
  comments: number;
  bookmarks: number;
  shares: number;
  avg_watch_duration: number;
  followers_gained: number;
  notes: string;
  is_promoted: boolean;
  full_text: string;
  cover_image_path: string | null;
  content_structure_code: string;   // FK → category_dictionary.code
  content_theme_code: string;       // FK → category_dictionary.code
  theme_note: string;               // 混合分类备注
}

interface Tag { id: string; name: string; }
interface NoteTag { note_id: string; tag_id: string; }
interface NoteSnapshot { /* 预留 */ }

interface CategoryDictionary {
  dimension: '内容结构' | '内容主题';
  code: string;          // PK
  name: string;          // 中文名
  description: string;
  effective_date: string;
  expiry_date: string | null;  // null=生效中
}

interface Dataset {
  notes: Note[];
  tags: Tag[];
  note_tags: NoteTag[];
  note_snapshots: NoteSnapshot[];
  category_dictionary: CategoryDictionary[];
}

// UI 筛选状态
interface FilterState {
  promoted: 'all' | 'natural' | 'promoted';
  structure: string;    // '' = 全部
  theme: string;        // '' = 全部
}
```

## CSV 数据格式

项目使用 4 个 CSV 文件，通过 `note_id` 关联：

| 文件 | 内容 |
|---|---|
| `notes_metrics.csv` | 指标数据（标题/日期/曝光/观看/互动/点赞/评论/收藏/分享/时长/涨粉/备注/薯条） |
| `notes_content.csv` | 文案正文 + 标签（`|` 分隔） |
| `数据字典.csv` | 分类字典（dimension/code/name/description/effective_date/expiry_date） |
| `笔记分类映射.csv` | 每篇笔记的内容结构/内容主题/混合备注 |

- `is_promoted`: `True` / `False`
- `click_rate` / `engagement_rate`: 百分比数值，如 `8.5` 表示 8.5%
- 日期格式：`YYYY-MM-DD`
- 包含逗号的字段需用双引号包裹

## 状态管理

- 不使用 Redux/Zustand 等状态管理库
- `App.tsx` 通过 Props 下传状态：`activeTab`, `selectedNoteId`, `promotedFilter`
- 排序状态在 `NotesTable` 组件内部通过 `useSortable` Hook 管理
- 数据通过 `useNotes` Hook 统一访问

## 依赖清单

```json
{
  "dependencies": {
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "recharts": "^2.12.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@types/papaparse": "^5.3.0",
    "@vitejs/plugin-react": "^4.3.0",
    "autoprefixer": "^10.4.0",
    "papaparse": "^5.4.0",
    "postcss": "^8.4.0",
    "tailwindcss": "^3.4.0",
    "tsx": "^4.0.0",
    "typescript": "^5.5.0",
    "vite": "^5.4.0"
  }
}
```

注意：`papaparse` 仅在 init 脚本中使用（Node.js），不会打包进浏览器 bundle。

## 部署信息

- **GitHub**: https://github.com/JimHuang423/xiaohongshu-dashboard
- **Netlify**: https://glistening-starburst-235f39.netlify.app
- **自动部署**: `git push master` → Netlify 自动构建，配置见 `netlify.toml`

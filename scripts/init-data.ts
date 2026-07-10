import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import Papa from 'papaparse'
const { parse } = Papa
import type { Dataset, Note, Tag, NoteTag, CategoryDictionary } from '../src/types/index.js'

const DATA_DIR = resolve(import.meta.dirname, '../data')
const METRICS_PATH = resolve(DATA_DIR, 'notes_metrics.csv')
const CONTENT_PATH = resolve(DATA_DIR, 'notes_content.csv')
const DICT_PATH = resolve(DATA_DIR, '数据字典.csv')
const CLASSIFY_PATH = resolve(DATA_DIR, '笔记分类映射.csv')
const OUTPUT_PATH = resolve(import.meta.dirname, '../src/data/db.json')

// ─── 读取 CSV ───
function readCSV(path: string): Record<string, string>[] {
  console.log(`读取: ${path}`)
  let content: string
  try {
    content = readFileSync(path, 'utf-8')
  } catch {
    console.error(`❌ 找不到文件: ${path}`)
    process.exit(1)
  }
  const result = parse(content, { header: true, skipEmptyLines: true })
  if (result.errors.length > 0) {
    console.warn(`⚠️  解析警告 (${path}):`, result.errors)
  }
  return result.data as Record<string, string>[]
}

const metricsRows = readCSV(METRICS_PATH)
const contentRows = readCSV(CONTENT_PATH)
const dictRows = readCSV(DICT_PATH)
const classifyRows = readCSV(CLASSIFY_PATH)
console.log(`指标表: ${metricsRows.length}, 内容表: ${contentRows.length}, 字典: ${dictRows.length}, 分类映射: ${classifyRows.length}`)

// ─── 解析分类字典 ───
const categoryDictionary: CategoryDictionary[] = dictRows.map(row => ({
  dimension: row.dimension?.trim() as '内容结构' | '内容主题',
  code: row.code?.trim(),
  name: row.name?.trim(),
  description: row.description?.trim(),
  effective_date: row.effective_date?.trim() || new Date().toISOString().slice(0, 10),
  expiry_date: row.expiry_date?.trim() || null,
}))

// ─── 构建分类映射 (note_id → classification) ───
const classifyMap = new Map<string, { structure: string; theme: string; themeNote: string }>()
for (const row of classifyRows) {
  const nid = row.note_id?.trim()
  if (!nid) continue
  classifyMap.set(nid, {
    structure: row.content_structure_code?.trim() ?? '',
    theme: row.content_theme_code?.trim() ?? '',
    themeNote: row.theme_note?.trim() ?? '',
  })
}

// ─── 构建内容查找 Map (note_id → content row) ───
const contentMap = new Map<string, Record<string, string>>()
for (const row of contentRows) {
  contentMap.set(row.note_id?.trim(), row)
}

// ─── 构建数据 ───
const notes: Note[] = []
const tagNameToId = new Map<string, string>()
const noteTags: NoteTag[] = []

function noteUid(noteId: string): string {
  return `note_${noteId.padStart(3, '0')}`
}
function tagUid(tagName: string): string {
  let hash = 0
  for (let i = 0; i < tagName.length; i++) {
    hash = ((hash << 5) - hash) + tagName.charCodeAt(i)
    hash |= 0
  }
  return `tag_${Math.abs(hash).toString(16)}`
}
function parsePercent(raw: string | undefined): number {
  if (!raw) return 0
  const val = Number(raw.replace('%', '').trim())
  return Number.isFinite(val) ? val : 0
}
function parseBool(raw: string | undefined): boolean {
  return raw?.trim().toLowerCase() === 'true'
}

for (const m of metricsRows) {
  const noteId = m.note_id?.trim()
  if (!noteId) continue

  const content = contentMap.get(noteId)
  const classify = classifyMap.get(noteId)

  const uid = noteUid(noteId)
  const isPromoted = parseBool(m.is_stove)

  const note: Note = {
    id: uid,
    title: m.title?.trim() ?? '',
    publish_date: m.publish_date?.trim() ?? '',
    impressions: Number(m.exposure) || 0,
    views: Number(m.views) || 0,
    click_rate: parsePercent(m.ctr),
    engagement_rate: parsePercent(m.engagement_rate),
    likes: Number(m.likes) || 0,
    comments: Number(m.comments) || 0,
    bookmarks: Number(m.favorites) || 0,
    shares: Number(m.shares) || 0,
    avg_watch_duration: Number(m.avg_watch_time_sec) || 0,
    followers_gained: Number(m.new_followers) || 0,
    notes: m.remark?.trim() ?? '',
    is_promoted: isPromoted,
    full_text: content?.full_text?.trim() ?? '',
    cover_image_path: null,
    content_structure_code: classify?.structure ?? '',
    content_theme_code: classify?.theme ?? '',
    theme_note: classify?.themeNote ?? '',
  }
  notes.push(note)

  const tagsStr = content?.tags?.trim()
  if (tagsStr) {
    const tagNames = tagsStr.split('|').map(t => t.trim()).filter(Boolean)
    for (const name of tagNames) {
      if (!tagNameToId.has(name)) {
        tagNameToId.set(name, tagUid(name))
      }
      noteTags.push({ note_id: uid, tag_id: tagNameToId.get(name)! })
    }
  }
}

const tags: Tag[] = Array.from(tagNameToId.entries()).map(([name, id]) => ({ id, name }))

// 构建 Dataset
const dataset: Dataset = {
  notes,
  tags,
  note_tags: noteTags,
  note_snapshots: [],
  category_dictionary: categoryDictionary,
}

writeFileSync(OUTPUT_PATH, JSON.stringify(dataset, null, 2), 'utf-8')

// ─── 统计 ───
const activeDict = categoryDictionary.filter(d => !d.expiry_date)
console.log('\n✅ 数据导入完成！')
console.log(`   笔记: ${notes.length}  标签: ${tags.length}  关联: ${noteTags.length}`)
console.log(`   薯条: ${notes.filter(n => n.is_promoted).length}  自然: ${notes.filter(n => !n.is_promoted).length}`)
console.log(`   字典条目: ${categoryDictionary.length} (生效中: ${activeDict.length})`)
console.log(`   内容结构: ${activeDict.filter(d => d.dimension === '内容结构').map(d => `${d.name}(${notes.filter(n => n.content_structure_code === d.code).length})`).join(', ')}`)
console.log(`   内容主题: ${activeDict.filter(d => d.dimension === '内容主题').map(d => `${d.name}(${notes.filter(n => n.content_theme_code === d.code).length})`).join(', ')}`)
console.log(`   输出: ${OUTPUT_PATH}`)

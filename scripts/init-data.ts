import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import Papa from 'papaparse'
const { parse } = Papa
import type { Dataset, Note, Tag, NoteTag } from '../src/types/index.js'

const DATA_DIR = resolve(import.meta.dirname, '../data')
const METRICS_PATH = resolve(DATA_DIR, 'notes_metrics.csv')
const CONTENT_PATH = resolve(DATA_DIR, 'notes_content.csv')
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
console.log(`指标表: ${metricsRows.length} 行, 内容表: ${contentRows.length} 行`)

// ─── 构建内容查找 Map (note_id → content row) ───
const contentMap = new Map<string, Record<string, string>>()
for (const row of contentRows) {
  contentMap.set(row.note_id?.trim(), row)
}

// ─── 构建数据 ───
const notes: Note[] = []
const tagNameToId = new Map<string, string>()
const noteTags: NoteTag[] = []

// 生成简单 ID（使用 note_id 数字部分）
function noteUid(noteId: string): string {
  return `note_${noteId.padStart(3, '0')}`
}
function tagUid(tagName: string): string {
  // 用标签名生成稳定 ID
  let hash = 0
  for (let i = 0; i < tagName.length; i++) {
    hash = ((hash << 5) - hash) + tagName.charCodeAt(i)
    hash |= 0
  }
  return `tag_${Math.abs(hash).toString(16)}`
}

// 解析百分比字符串 "17.7%" → 17.7
function parsePercent(raw: string | undefined): number {
  if (!raw) return 0
  const val = Number(raw.replace('%', '').trim())
  return Number.isFinite(val) ? val : 0
}

// 解析布尔 "True"/"False"
function parseBool(raw: string | undefined): boolean {
  return raw?.trim().toLowerCase() === 'true'
}

for (const m of metricsRows) {
  const noteId = m.note_id?.trim()
  if (!noteId) continue

  const content = contentMap.get(noteId)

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
  }
  notes.push(note)

  // 处理标签（用 | 分隔，仅来自内容表）
  const tagsStr = content?.tags?.trim()
  if (tagsStr) {
    const tagNames = tagsStr.split('|').map(t => t.trim()).filter(Boolean)
    for (const name of tagNames) {
      if (!tagNameToId.has(name)) {
        tagNameToId.set(name, tagUid(name))
      }
      noteTags.push({
        note_id: uid,
        tag_id: tagNameToId.get(name)!,
      })
    }
  }
}

// 生成标签表
const tags: Tag[] = Array.from(tagNameToId.entries()).map(([name, id]) => ({
  id,
  name,
}))

// 构建 Dataset
const dataset: Dataset = {
  notes,
  tags,
  note_tags: noteTags,
  note_snapshots: [],
}

// 写入 JSON
writeFileSync(OUTPUT_PATH, JSON.stringify(dataset, null, 2), 'utf-8')

// ─── 统计 ───
console.log('\n✅ 数据导入完成！')
console.log(`   笔记数量: ${notes.length}`)
console.log(`   标签数量: ${tags.length}`)
console.log(`   关联记录: ${noteTags.length}`)
console.log(`   薯条笔记: ${notes.filter(n => n.is_promoted).length} 篇`)
console.log(`   自然流量: ${notes.filter(n => !n.is_promoted).length} 篇`)
console.log(`   输出文件: ${OUTPUT_PATH}`)

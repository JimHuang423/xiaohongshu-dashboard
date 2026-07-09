import { useEffect, useCallback } from 'react'
import type { Note, Tag } from '../../types'
import { formatDate } from '../../utils/format'
import TagBadge from './TagBadge'

interface NoteDetailProps {
  note: Note
  tags: Tag[]
  onClose: () => void
}

/**
 * 笔记详情面板
 * 桌面端：右侧滑入面板 (w-[420px]) + 半透明遮罩
 * 移动端：底部滑入 Sheet (max-h-[80vh])
 */
export default function NoteDetail({ note, tags, onClose }: NoteDetailProps) {
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
  }, [onClose])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [handleKeyDown])

  return (
    <>
      {/* 遮罩层 */}
      <div
        className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* 详情面板 */}
      <div
        className={`
          fixed z-50 bg-white shadow-lg
          animate-slide-in
          md:top-0 md:right-0 md:h-full md:w-[420px] md:rounded-l-2xl
          max-md:bottom-0 max-md:left-0 max-md:right-0 max-md:max-h-[80vh] max-md:rounded-t-2xl
        `}
      >
        {/* 关闭按钮 — 绝对定位，不参与滚动 */}
        <div className="absolute top-0 right-0 p-4 z-10">
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:bg-gray-100 text-apple-secondary transition-colors"
            aria-label="关闭"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* 可滚动内容区 */}
        <div className="h-full overflow-y-auto overscroll-contain">
          <div className="px-6 pt-14 pb-10 space-y-5">
            {/* 标题 */}
            <h2 className="text-xl font-semibold text-apple-primary leading-snug">
              {note.title}
            </h2>

            {/* 发布日期 + 薯条标记 */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-apple-secondary">
                {formatDate(note.publish_date)}
              </span>
              {note.is_promoted && (
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-apple-warning/15 text-apple-warning">
                  薯条推广
                </span>
              )}
            </div>

            <hr className="border-apple-divider-subtle" />

            {/* 正文 */}
            <div>
              <h3 className="text-sm font-semibold text-apple-secondary uppercase tracking-wider mb-3">
                文案正文
              </h3>
              <div className="text-sm text-apple-primary leading-relaxed whitespace-pre-wrap break-words">
                {note.full_text || '暂无正文'}
              </div>
            </div>

            {/* 标签 */}
            {tags.length > 0 && (
              <>
                <hr className="border-apple-divider-subtle" />
                <div>
                  <h3 className="text-sm font-semibold text-apple-secondary uppercase tracking-wider mb-3">
                    标签
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {tags.map(tag => (
                      <TagBadge key={tag.id} name={tag.name} />
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* 备注 */}
            {note.notes && (
              <>
                <hr className="border-apple-divider-subtle" />
                <div>
                  <h3 className="text-sm font-semibold text-apple-secondary uppercase tracking-wider mb-3">
                    备注
                  </h3>
                  <p className="text-sm text-apple-primary">{note.notes}</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

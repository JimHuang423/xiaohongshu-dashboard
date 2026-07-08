import { useState, useCallback } from 'react'
import AppShell from './components/layout/AppShell'
import OverviewPanel from './components/overview/OverviewPanel'
import NotesTable from './components/table/NotesTable'
import NoteDetail from './components/detail/NoteDetail'
import { useNotes } from './hooks/useNotes'
import type { ActiveTab, PromotedFilter } from './types'

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview')
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null)
  const [overviewFilter, setOverviewFilter] = useState<PromotedFilter>('all')
  const [tableFilter, setTableFilter] = useState<PromotedFilter>('all')

  const { getNoteById, getTagsForNote } = useNotes()

  const selectedNote = selectedNoteId ? getNoteById(selectedNoteId) : null
  const selectedTags = selectedNoteId ? getTagsForNote(selectedNoteId) : []

  const handleTabChange = useCallback((tab: ActiveTab) => {
    setActiveTab(tab)
    setSelectedNoteId(null)
  }, [])

  const handleNoteClick = useCallback((noteId: string) => {
    setSelectedNoteId(noteId)
  }, [])

  const handleCloseDetail = useCallback(() => {
    setSelectedNoteId(null)
  }, [])

  return (
    <AppShell activeTab={activeTab} onTabChange={handleTabChange}>
      {activeTab === 'overview' && (
        <OverviewPanel
          filter={overviewFilter}
          onFilterChange={(v) => setOverviewFilter(v as PromotedFilter)}
          onNoteClick={handleNoteClick}
        />
      )}
      {activeTab === 'table' && (
        <NotesTable
          filter={tableFilter}
          onFilterChange={(v) => setTableFilter(v as PromotedFilter)}
          onNoteClick={handleNoteClick}
        />
      )}

      {/* 笔记详情面板 */}
      {selectedNote && (
        <NoteDetail
          note={selectedNote}
          tags={selectedTags}
          onClose={handleCloseDetail}
        />
      )}
    </AppShell>
  )
}

export default App

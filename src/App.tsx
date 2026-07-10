import { useState, useCallback } from 'react'
import AppShell from './components/layout/AppShell'
import OverviewPanel from './components/overview/OverviewPanel'
import NotesTable from './components/table/NotesTable'
import NoteDetail from './components/detail/NoteDetail'
import { useNotes } from './hooks/useNotes'
import type { ActiveTab, FilterState } from './types'

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview')
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null)
  const [overviewFilter, setOverviewFilter] = useState<FilterState>({ promoted: 'all', structure: '', theme: '' })
  const [tableFilter, setTableFilter] = useState<FilterState>({ promoted: 'all', structure: '', theme: '' })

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
          onFilterChange={setOverviewFilter}
          onNoteClick={handleNoteClick}
        />
      )}
      {activeTab === 'table' && (
        <NotesTable
          filter={tableFilter}
          onFilterChange={setTableFilter}
          onNoteClick={handleNoteClick}
        />
      )}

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

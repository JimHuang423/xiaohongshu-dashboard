import type { ReactNode } from 'react'
import Header from './Header'
import TabBar from './TabBar'
import type { ActiveTab } from '../../types'

interface AppShellProps {
  activeTab: ActiveTab
  onTabChange: (tab: ActiveTab) => void
  children: ReactNode
}

/**
 * 页面整体布局容器
 */
export default function AppShell({ activeTab, onTabChange, children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-apple-bg">
      <Header />
      <TabBar activeTab={activeTab} onTabChange={onTabChange} />
      <main className="max-w-7xl mx-auto px-6 py-4">
        {children}
      </main>
    </div>
  )
}

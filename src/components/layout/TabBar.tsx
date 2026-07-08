import type { ActiveTab } from '../../types'

interface TabBarProps {
  activeTab: ActiveTab
  onTabChange: (tab: ActiveTab) => void
}

const TABS: { key: ActiveTab; label: string }[] = [
  { key: 'overview', label: '总览看板' },
  { key: 'table', label: '笔记明细' },
]

/**
 * Tab 切换栏 — Apple 风格下划线指示器
 */
export default function TabBar({ activeTab, onTabChange }: TabBarProps) {
  return (
    <nav className="flex gap-0 border-b border-apple-divider bg-white">
      <div className="max-w-7xl mx-auto px-6 flex">
        {TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={`
              relative px-5 py-3 text-sm font-medium transition-colors
              ${activeTab === tab.key
                ? 'text-apple-accent'
                : 'text-apple-secondary hover:text-apple-primary'
              }
            `}
          >
            {tab.label}
            {activeTab === tab.key && (
              <span className="absolute bottom-0 left-5 right-5 h-0.5 bg-apple-accent rounded-full" />
            )}
          </button>
        ))}
      </div>
    </nav>
  )
}

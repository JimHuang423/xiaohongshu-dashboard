/**
 * 页面顶栏 — 标题
 */
export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-apple-bg/80 backdrop-blur-md border-b border-apple-divider">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <h1 className="text-2xl font-semibold text-apple-primary tracking-tight">
          小红书运营数据复盘看板
        </h1>
      </div>
    </header>
  )
}

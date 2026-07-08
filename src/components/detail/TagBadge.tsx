/**
 * 标签药丸徽章
 */
export default function TagBadge({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full bg-gray-100 text-xs font-medium text-apple-secondary">
      {name}
    </span>
  )
}

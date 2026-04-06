import { Page } from '@/lib/types'
import Badge from '@/components/ui/Badge'

interface SiteStructurePreviewProps {
  pages: Page[]
  keyword: string
}

function getTypeVariant(type: Page['type']): 'default' | 'success' | 'warning' | 'info' | 'purple' {
  const map = {
    home: 'info' as const,
    pillar: 'purple' as const,
    supporting: 'success' as const,
    blog: 'default' as const,
  }
  return map[type]
}

function getTypeIcon(type: Page['type']) {
  const icons = {
    home: '🏠',
    pillar: '⭐',
    supporting: '📄',
    blog: '📝',
  }
  return icons[type]
}

export default function SiteStructurePreview({ pages, keyword }: SiteStructurePreviewProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Site Structure</h2>
        <p className="text-gray-500 mt-1">
          Your affiliate site for <span className="font-semibold text-purple-700">{keyword}</span> will have {pages.length} pages.
        </p>
      </div>
      <div className="border border-gray-200 rounded-xl overflow-hidden">
        <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <span className="text-xs text-gray-500 ml-2 font-mono">your-site.com</span>
        </div>
        <div className="divide-y divide-gray-100">
          {pages.map((page) => (
            <div key={page.id} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <span className="text-lg">{getTypeIcon(page.type)}</span>
                <div>
                  <p className="text-sm font-medium text-gray-900">{page.title}</p>
                  <p className="text-xs text-gray-500 font-mono">{page.path}</p>
                </div>
              </div>
              <Badge variant={getTypeVariant(page.type)}>
                {page.type}
              </Badge>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(['home', 'pillar', 'supporting', 'blog'] as const).map((type) => {
          const count = pages.filter((p) => p.type === type).length
          return (
            <div key={type} className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-gray-900">{count}</p>
              <p className="text-xs text-gray-500 capitalize mt-0.5">{type} pages</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

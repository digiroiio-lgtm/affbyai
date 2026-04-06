import Link from 'next/link'
import Badge from '@/components/ui/Badge'
import { Site } from '@/lib/types'

interface SiteCardProps {
  site: Site
}

function getStatusVariant(status: Site['status']): 'default' | 'success' | 'warning' | 'error' | 'info' | 'purple' {
  const map = {
    draft: 'default' as const,
    generating: 'warning' as const,
    ready: 'success' as const,
    deployed: 'info' as const,
  }
  return map[status]
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function SiteCard({ site }: SiteCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all p-6">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-gray-900 text-lg capitalize truncate max-w-[160px]">
          {site.keyword}
        </h3>
        <Badge variant={getStatusVariant(site.status)}>
          {site.status.charAt(0).toUpperCase() + site.status.slice(1)}
        </Badge>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span>{site.structure?.length ?? 0} pages</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>{formatDate(site.created_at)}</span>
        </div>
        {site.keywords?.length > 0 && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
            </svg>
            <span>{site.keywords.length} keywords</span>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <Link
          href={`/dashboard/sites/${site.id}`}
          className="flex-1 text-center py-2 px-3 text-sm font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
        >
          View
        </Link>
        <button className="flex-1 py-2 px-3 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:opacity-90 rounded-lg transition-opacity">
          {site.status === 'deployed' ? 'Manage' : 'Deploy'}
        </button>
      </div>
    </div>
  )
}

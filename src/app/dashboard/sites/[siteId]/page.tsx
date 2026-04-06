'use client'

import { startTransition, useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Site } from '@/lib/types'
import Badge from '@/components/ui/Badge'
import ContentPreview from '@/components/site/ContentPreview'
import AffiliateCTABlock from '@/components/site/AffiliateCTABlock'
import EmailCaptureBlock from '@/components/site/EmailCaptureBlock'
import SEOPreview from '@/components/site/SEOPreview'

type Tab = 'overview' | 'pages' | 'seo' | 'affiliates' | 'email'

function getStatusVariant(status: Site['status']): 'default' | 'success' | 'warning' | 'info' {
  const map = { draft: 'default' as const, generating: 'warning' as const, ready: 'success' as const, deployed: 'info' as const }
  return map[status]
}

export default function SiteDetailPage() {
  const { siteId } = useParams<{ siteId: string }>()
  const router = useRouter()
  const [site, setSite] = useState<Site | null>(null)
  const [activeTab, setActiveTab] = useState<Tab>('overview')

  useEffect(() => {
    const stored = localStorage.getItem('affbyai_sites')
    if (stored) {
      const sites: Site[] = JSON.parse(stored)
      const found = sites.find((s) => s.id === siteId)
      if (found) startTransition(() => setSite(found))
      else router.push('/dashboard')
    } else {
      router.push('/dashboard')
    }
  }, [siteId, router])

  if (!site) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <svg className="animate-spin h-10 w-10 text-purple-600 mx-auto mb-3" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-gray-500">Loading site...</p>
        </div>
      </div>
    )
  }

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'pages', label: `Pages (${site.structure?.length || 0})`, icon: '📄' },
    { id: 'seo', label: 'SEO', icon: '🔍' },
    { id: 'affiliates', label: 'Affiliates', icon: '🔗' },
    { id: 'email', label: 'Email', icon: '📧' },
  ]

  const pagesWithContent = site.structure?.filter((p) => p.content) || []
  const allAffiliateCTAs = pagesWithContent.flatMap((p) => p.content?.affiliate_ctas || [])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 mb-1">
            <Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-700">← Dashboard</Link>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-gray-900 capitalize">{site.keyword}</h1>
                <Badge variant={getStatusVariant(site.status)}>
                  {site.status.charAt(0).toUpperCase() + site.status.slice(1)}
                </Badge>
              </div>
              <p className="text-sm text-gray-500 mt-0.5">
                Created {new Date(site.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                Export
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity">
                Deploy Site 🚀
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mt-6 border-b border-gray-200 -mb-px overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-purple-600 text-purple-700'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Total Pages', value: site.structure?.length || 0, icon: '📄' },
                { label: 'Keywords', value: site.keywords?.length || 0, icon: '🔍' },
                { label: 'Pages with Content', value: pagesWithContent.length, icon: '✍️' },
                { label: 'Affiliate CTAs', value: allAffiliateCTAs.length, icon: '🔗' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 text-center">
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Site Details</h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Main Keyword', value: site.keyword },
                  { label: 'Status', value: site.status },
                  { label: 'Affiliate Network', value: site.affiliate_network || 'Amazon' },
                  { label: 'Email Provider', value: site.email_provider || 'Mailchimp' },
                  { label: 'Created', value: new Date(site.created_at).toLocaleString() },
                  { label: 'Topic Clusters', value: '5 clusters' },
                ].map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{item.label}</dt>
                    <dd className="mt-0.5 text-sm text-gray-900 capitalize">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {site.keywords?.length > 0 && (
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Top Keywords</h3>
                <div className="flex flex-wrap gap-2">
                  {site.keywords.slice(0, 30).map((kw, i) => (
                    <span key={i} className="text-xs bg-blue-50 text-blue-700 border border-blue-100 px-2 py-1 rounded-full">{kw}</span>
                  ))}
                  {site.keywords.length > 30 && (
                    <span className="text-xs text-gray-400">+{site.keywords.length - 30} more</span>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Pages */}
        {activeTab === 'pages' && (
          <div className="space-y-6">
            {site.structure?.length > 0 ? (
              <>
                <div className="grid grid-cols-1 gap-4">
                  {site.structure.map((page) => (
                    <div key={page.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-gray-900">{page.title}</h3>
                          <p className="text-xs font-mono text-gray-500 mt-0.5">{page.path}</p>
                        </div>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          page.type === 'home' ? 'bg-blue-100 text-blue-700' :
                          page.type === 'pillar' ? 'bg-purple-100 text-purple-700' :
                          page.type === 'supporting' ? 'bg-green-100 text-green-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {page.type}
                        </span>
                      </div>
                      {page.content && (
                        <ContentPreview content={page.content} pageTitle={page.title} />
                      )}
                      {!page.content && (
                        <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-400 text-center">
                          Content not generated yet
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-16 text-gray-400">No pages generated yet</div>
            )}
          </div>
        )}

        {/* SEO */}
        {activeTab === 'seo' && (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            {site.seo ? (
              <SEOPreview seo={site.seo} keyword={site.keyword} />
            ) : (
              <div className="text-center py-16 text-gray-400">No SEO data generated yet</div>
            )}
          </div>
        )}

        {/* Affiliates */}
        {activeTab === 'affiliates' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Affiliate Products ({allAffiliateCTAs.length})</h3>
              {allAffiliateCTAs.length > 0 ? (
                <AffiliateCTABlock ctas={allAffiliateCTAs} />
              ) : (
                <div className="text-center py-10 text-gray-400">No affiliate CTAs generated yet</div>
              )}
            </div>
          </div>
        )}

        {/* Email */}
        {activeTab === 'email' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Email Capture Preview</h3>
              <EmailCaptureBlock keyword={site.keyword} />
            </div>
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Email Configuration</h3>
              <dl className="space-y-3">
                {[
                  { label: 'Provider', value: site.email_provider || 'Mailchimp' },
                  { label: 'Status', value: 'Not connected' },
                  { label: 'Subscribers', value: '0' },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between py-2 border-b border-gray-100">
                    <dt className="text-sm text-gray-500">{item.label}</dt>
                    <dd className="text-sm font-medium text-gray-900">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <button className="mt-4 w-full py-2.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                Connect Email Provider
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

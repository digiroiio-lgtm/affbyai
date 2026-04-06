'use client'

import { useState } from 'react'
import Link from 'next/link'
import SiteCard from '@/components/dashboard/SiteCard'
import { Site } from '@/lib/types'

export default function DashboardPage() {
  const [sites] = useState<Site[]>(() => {
    if (typeof window === 'undefined') return []
    try {
      const stored = localStorage.getItem('affbyai_sites')
      return stored ? (JSON.parse(stored) as Site[]) : []
    } catch {
      return []
    }
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Sites</h1>
            <p className="text-gray-500 mt-1">{sites.length} affiliate site{sites.length !== 1 ? 's' : ''} built</p>
          </div>
          <Link
            href="/dashboard/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg text-sm hover:opacity-90 transition-opacity shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Create New Site
          </Link>
        </div>

        {/* Stats bar */}
        {sites.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Sites', value: sites.length },
              { label: 'Ready', value: sites.filter((s) => s.status === 'ready' || s.status === 'deployed').length },
              { label: 'Deployed', value: sites.filter((s) => s.status === 'deployed').length },
              { label: 'Total Pages', value: sites.reduce((acc, s) => acc + (s.structure?.length || 0), 0) },
            ].map((stat) => (
              <div key={stat.label} className="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-sm">
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Sites grid */}
        {sites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sites.map((site) => (
              <SiteCard key={site.id} site={site} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="text-6xl mb-4">🚀</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Build Your First Affiliate Site</h2>
            <p className="text-gray-500 max-w-md mb-8">
              Enter a keyword and let AI generate a complete affiliate site with content, SEO, and monetization — in minutes.
            </p>
            <Link
              href="/dashboard/new"
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity shadow-md"
            >
              Create Your First Site →
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

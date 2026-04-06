'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import StepProgress from '@/components/dashboard/StepProgress'
import KeywordInput from '@/components/site/KeywordInput'
import SiteStructurePreview from '@/components/site/SiteStructurePreview'
import ContentPreview from '@/components/site/ContentPreview'
import { KeywordData, Page, PageContent, SEOData, Site } from '@/lib/types'

type WizardStep = 1 | 2 | 3 | 4 | 5

function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return Math.random().toString(36).slice(2, 11)
}

export default function NewSitePage() {
  const router = useRouter()
  const [step, setStep] = useState<WizardStep>(1)
  const [keyword, setKeyword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Data from each step
  const [keywordData, setKeywordData] = useState<KeywordData | null>(null)
  const [pages, setPages] = useState<Page[]>([])
  const [generatedPages, setGeneratedPages] = useState<Page[]>([])
  const [seoData, setSeoData] = useState<SEOData | null>(null)
  const [progress, setProgress] = useState(0)

  const handleGenerateKeywords = async () => {
    if (!keyword.trim()) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/generate-keywords', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyword }),
      })
      const data = await res.json()
      setKeywordData(data)
      setStep(2)
    } catch {
      setError('Failed to generate keywords. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateStructure = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/generate-structure', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyword, keywords: keywordData?.long_tail }),
      })
      const data = await res.json()
      setPages(data.pages || [])
      setStep(3)
    } catch {
      setError('Failed to generate structure. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateContent = async () => {
    setLoading(true)
    setError('')
    setProgress(0)
    try {
      const contentPages: Page[] = []
      const pagesToGenerate = pages.slice(0, 5)

      for (let i = 0; i < pagesToGenerate.length; i++) {
        const page = pagesToGenerate[i]
        setProgress(Math.round(((i + 0.5) / pagesToGenerate.length) * 100))
        const res = await fetch('/api/generate-content', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ keyword, page }),
        })
        const data = await res.json()
        contentPages.push({ ...page, content: data.content as PageContent })
        setProgress(Math.round(((i + 1) / pagesToGenerate.length) * 100))
      }

      // Remaining pages without content
      const remainingPages = pages.slice(5)
      setGeneratedPages([...contentPages, ...remainingPages])
      setStep(4)
    } catch {
      setError('Failed to generate content. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGenerateSEO = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/generate-seo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyword, pages }),
      })
      const data = await res.json()
      setSeoData(data.seo)
      setStep(5)
    } catch {
      setError('Failed to generate SEO data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveSite = () => {
    const newSite: Site = {
      id: generateId(),
      keyword,
      status: 'ready',
      created_at: new Date().toISOString(),
      keywords: keywordData?.long_tail || [],
      structure: generatedPages.length > 0 ? generatedPages : pages,
      seo: seoData || { sitemap: '', robots_txt: '', pages: [] },
      affiliate_network: 'Amazon',
      email_provider: 'Mailchimp',
    }

    const existing = JSON.parse(localStorage.getItem('affbyai_sites') || '[]')
    localStorage.setItem('affbyai_sites', JSON.stringify([newSite, ...existing]))
    router.push(`/dashboard/sites/${newSite.id}`)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Create New Affiliate Site</h1>
          <p className="text-gray-500">Follow the steps to generate your complete affiliate site with AI.</p>
        </div>

        {/* Step progress */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-6">
          <StepProgress currentStep={step} />
        </div>

        {/* Error message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-6 text-sm">
            {error}
          </div>
        )}

        {/* Step content */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
          {/* Step 1: Enter keyword */}
          {step === 1 && (
            <KeywordInput
              value={keyword}
              onChange={setKeyword}
              onSubmit={handleGenerateKeywords}
              loading={loading}
            />
          )}

          {/* Step 2: Keyword results */}
          {step === 2 && keywordData && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Keyword Research Results</h2>
                <p className="text-gray-500 mt-1">
                  AI generated <span className="font-semibold text-purple-700">{keywordData.long_tail.length} keywords</span> for &quot;{keyword}&quot;
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Long-tail', count: keywordData.long_tail.length },
                  { label: 'Clusters', count: keywordData.topic_clusters.length },
                  { label: 'Buyer Intent', count: keywordData.buyer_intent.length },
                  { label: 'FAQ Keywords', count: keywordData.faq_keywords.length },
                ].map((s) => (
                  <div key={s.label} className="bg-purple-50 rounded-xl p-3 text-center">
                    <p className="text-2xl font-bold text-purple-700">{s.count}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">Topic Clusters</p>
                <div className="space-y-2">
                  {keywordData.topic_clusters.slice(0, 3).map((cluster, i) => (
                    <div key={i} className="border border-gray-100 rounded-lg p-3 bg-gray-50">
                      <p className="font-medium text-gray-800 text-sm">{cluster.pillar}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {cluster.supporting.slice(0, 3).map((kw, j) => (
                          <span key={j} className="text-xs bg-white border border-gray-200 text-gray-600 px-2 py-0.5 rounded-full">{kw}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">Sample Long-tail Keywords</p>
                <div className="flex flex-wrap gap-2">
                  {keywordData.long_tail.slice(0, 20).map((kw, i) => (
                    <span key={i} className="text-xs bg-blue-50 text-blue-700 border border-blue-100 px-2 py-1 rounded-full">{kw}</span>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerateStructure}
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Generating Site Structure...
                  </>
                ) : (
                  'Generate Site Structure →'
                )}
              </button>
            </div>
          )}

          {/* Step 3: Site structure */}
          {step === 3 && (
            <div className="space-y-6">
              <SiteStructurePreview pages={pages} keyword={keyword} />
              <button
                onClick={handleGenerateContent}
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Writing Content ({progress}%)...
                  </>
                ) : (
                  'Generate Content for All Pages →'
                )}
              </button>
              {loading && progress > 0 && (
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}
            </div>
          )}

          {/* Step 4: Content preview */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Content Generated!</h2>
                <p className="text-gray-500 mt-1">
                  AI wrote content for {generatedPages.filter((p) => p.content).length} pages.
                </p>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {generatedPages
                  .filter((p) => p.content)
                  .slice(0, 3)
                  .map((page) => (
                    <ContentPreview key={page.id} content={page.content!} pageTitle={page.title} />
                  ))}
              </div>

              <button
                onClick={handleGenerateSEO}
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Generating SEO...
                  </>
                ) : (
                  'Generate SEO & Preview Site →'
                )}
              </button>
            </div>
          )}

          {/* Step 5: Preview & deploy */}
          {step === 5 && seoData && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">🎉 Your Site Is Ready!</h2>
                <p className="text-gray-500 mt-1">
                  Everything has been generated for your <strong>{keyword}</strong> affiliate site.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Pages', value: pages.length, icon: '📄' },
                  { label: 'Keywords', value: keywordData?.long_tail.length || 0, icon: '🔍' },
                  { label: 'SEO Pages', value: seoData.pages.length, icon: '📊' },
                  { label: 'Clusters', value: keywordData?.topic_clusters.length || 0, icon: '🏗️' },
                ].map((s) => (
                  <div key={s.label} className="bg-green-50 border border-green-200 rounded-xl p-3 text-center">
                    <div className="text-2xl mb-1">{s.icon}</div>
                    <p className="text-xl font-bold text-green-700">{s.value}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>

              <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
                <p className="text-sm font-semibold text-gray-700 mb-2">Google Search Preview</p>
                {seoData.pages[0] && (
                  <>
                    <p className="text-blue-600 hover:underline cursor-pointer text-base">{seoData.pages[0].meta_title}</p>
                    <p className="text-green-700 text-xs">https://your-site.com{seoData.pages[0].path}</p>
                    <p className="text-gray-600 text-sm mt-1">{seoData.pages[0].meta_description}</p>
                  </>
                )}
              </div>

              <button
                onClick={handleSaveSite}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-lg rounded-xl hover:opacity-90 transition-opacity shadow-lg"
              >
                🚀 Save & View My Site
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

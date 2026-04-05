import { SEOData } from '@/lib/types'

interface SEOPreviewProps {
  seo: SEOData
  keyword: string
}

export default function SEOPreview({ seo, keyword }: SEOPreviewProps) {
  const firstPage = seo.pages?.[0]

  return (
    <div className="space-y-4">
      {/* Google preview */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Google Search Preview</p>
        <div className="border border-gray-200 rounded-xl p-4 bg-white">
          {firstPage ? (
            <>
              <p className="text-blue-600 text-lg hover:underline cursor-pointer">{firstPage.meta_title}</p>
              <p className="text-green-700 text-xs">https://your-site.com{firstPage.path}</p>
              <p className="text-gray-600 text-sm mt-1 line-clamp-2">{firstPage.meta_description}</p>
            </>
          ) : (
            <p className="text-gray-400 text-sm">No SEO data available</p>
          )}
        </div>
      </div>

      {/* Sitemap preview */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">XML Sitemap (Preview)</p>
        <pre className="bg-gray-900 text-green-400 text-xs rounded-xl p-4 overflow-auto max-h-36 font-mono">
          {seo.sitemap?.slice(0, 500) + (seo.sitemap?.length > 500 ? '\n...' : '') || 'No sitemap generated'}
        </pre>
      </div>

      {/* Pages meta */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">All Pages SEO ({seo.pages?.length || 0} pages)</p>
        <div className="space-y-2 max-h-60 overflow-y-auto">
          {seo.pages?.map((page, i) => (
            <div key={i} className="border border-gray-100 rounded-lg p-3 bg-gray-50">
              <p className="text-xs font-mono text-gray-500">{page.path}</p>
              <p className="text-sm font-medium text-gray-800 mt-0.5">{page.meta_title}</p>
              <p className="text-xs text-gray-500 line-clamp-2 mt-0.5">{page.meta_description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* robots.txt */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">robots.txt</p>
        <pre className="bg-gray-900 text-green-400 text-xs rounded-xl p-4 font-mono">
          {seo.robots_txt || '# No robots.txt generated'}
        </pre>
      </div>
    </div>
  )
}

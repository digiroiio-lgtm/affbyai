import { PageContent } from '@/lib/types'

interface ContentPreviewProps {
  content: PageContent
  pageTitle: string
}

export default function ContentPreview({ content, pageTitle }: ContentPreviewProps) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 px-6 py-4 border-b border-gray-200">
        <h3 className="font-bold text-gray-900 text-lg">{pageTitle}</h3>
        <p className="text-purple-700 font-semibold text-xl mt-1">{content.h1}</p>
      </div>
      <div className="p-6 space-y-4">
        {content.sections.slice(0, 2).map((section, i) => (
          <div key={i}>
            <h4 className="font-semibold text-gray-800 mb-2">{section.h2}</h4>
            <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">{section.content}</p>
          </div>
        ))}
        {content.sections.length > 2 && (
          <p className="text-sm text-gray-400">+ {content.sections.length - 2} more sections...</p>
        )}
        {content.affiliate_ctas.length > 0 && (
          <div className="mt-4 border-t border-gray-100 pt-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Affiliate Products</p>
            <div className="space-y-2">
              {content.affiliate_ctas.slice(0, 2).map((cta, i) => (
                <div key={i} className="flex items-center justify-between bg-orange-50 border border-orange-100 rounded-lg px-3 py-2">
                  <div>
                    <p className="text-sm font-medium text-gray-800">{cta.product_name}</p>
                    <p className="text-xs text-gray-500">{cta.price} · ⭐ {cta.rating}/5</p>
                  </div>
                  <span className="text-xs bg-orange-200 text-orange-800 px-2 py-1 rounded-full">{cta.network}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

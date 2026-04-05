import { AffiliateCTA } from '@/lib/types'

interface AffiliateCTABlockProps {
  ctas: AffiliateCTA[]
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= Math.round(rating) ? 'text-yellow-400' : 'text-gray-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-xs text-gray-500 ml-1">{rating}/5</span>
    </div>
  )
}

export default function AffiliateCTABlock({ ctas }: AffiliateCTABlockProps) {
  return (
    <div className="space-y-3">
      {ctas.map((cta, i) => (
        <div
          key={i}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-xl p-4"
        >
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <p className="font-semibold text-gray-900">{cta.product_name}</p>
              <span className="text-xs bg-orange-200 text-orange-800 px-2 py-0.5 rounded-full">{cta.network}</span>
            </div>
            <StarRating rating={cta.rating} />
          </div>
          <div className="flex items-center gap-3">
            <span className="font-bold text-gray-900 text-lg">{cta.price}</span>
            <a
              href={cta.affiliate_link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
            >
              Check Price →
            </a>
          </div>
        </div>
      ))}
    </div>
  )
}

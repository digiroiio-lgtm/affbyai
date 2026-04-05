interface EmailCaptureBlockProps {
  keyword: string
}

export default function EmailCaptureBlock({ keyword }: EmailCaptureBlockProps) {
  return (
    <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl p-6 text-white">
      <h3 className="text-xl font-bold mb-2">
        Get the Best {keyword} Deals Delivered to Your Inbox
      </h3>
      <p className="text-purple-100 text-sm mb-4">
        Join 10,000+ shoppers who save money with our weekly price alerts and exclusive discounts.
      </p>
      <div className="flex gap-2">
        <input
          type="email"
          placeholder="Enter your email"
          className="flex-1 px-4 py-2.5 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-white placeholder:text-gray-400"
        />
        <button className="px-4 py-2.5 bg-white text-purple-700 font-semibold text-sm rounded-lg hover:bg-purple-50 transition-colors whitespace-nowrap">
          Subscribe
        </button>
      </div>
      <p className="text-xs text-purple-200 mt-2">No spam. Unsubscribe anytime. 🔒</p>
    </div>
  )
}

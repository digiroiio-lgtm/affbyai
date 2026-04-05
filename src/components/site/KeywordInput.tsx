interface KeywordInputProps {
  value: string
  onChange: (v: string) => void
  onSubmit: () => void
  loading?: boolean
}

export default function KeywordInput({ value, onChange, onSubmit, loading }: KeywordInputProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Enter Your Niche Keyword</h2>
        <p className="text-gray-500 mt-1">Enter a broad keyword and AI will build a complete affiliate site around it.</p>
      </div>
      <div className="flex gap-3">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !loading && value.trim() && onSubmit()}
          placeholder="e.g. best home espresso machine"
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
        <button
          onClick={onSubmit}
          disabled={loading || !value.trim()}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity flex items-center gap-2"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Generating...
            </>
          ) : (
            'Generate →'
          )}
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {['best coffee grinder', 'home gym equipment', 'standing desk', 'gaming chair', 'air purifier'].map((suggestion) => (
          <button
            key={suggestion}
            onClick={() => onChange(suggestion)}
            className="px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  )
}

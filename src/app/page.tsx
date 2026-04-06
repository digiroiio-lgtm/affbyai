import Link from 'next/link'

const FEATURES = [
  { icon: '🔍', title: 'Keyword Research', desc: 'AI generates 100+ long-tail keywords, clusters, and buyer intent terms for your niche.' },
  { icon: '🏗️', title: 'Site Architecture', desc: 'Automatic site structure with pillar pages, supporting content, and blog hierarchy.' },
  { icon: '✍️', title: 'AI Content Writing', desc: 'Full articles with H1/H2 headings, comparison tables, and FAQ sections written by AI.' },
  { icon: '🔗', title: 'Affiliate CTAs', desc: 'Pre-built affiliate call-to-action blocks with product comparisons and price data.' },
  { icon: '📧', title: 'Email Capture', desc: 'Integrated email opt-in forms to build your subscriber list from day one.' },
  { icon: '📊', title: 'Technical SEO', desc: 'Auto-generated XML sitemap, robots.txt, meta tags, and schema markup.' },
  { icon: '🚀', title: 'One-Click Deploy', desc: 'Deploy your complete affiliate site to the web instantly with custom domain support.' },
  { icon: '📈', title: 'Analytics Ready', desc: 'Built-in tracking for affiliate clicks, conversions, and revenue attribution.' },
]

const PRICING = [
  {
    name: 'Starter',
    price: '$29',
    period: '/month',
    description: 'Perfect for beginners building their first affiliate site.',
    features: ['3 affiliate sites', '50 AI content pages/mo', 'Basic SEO tools', 'Email capture forms', 'Amazon affiliate support'],
    cta: 'Start Free Trial',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$79',
    period: '/month',
    description: 'For serious affiliate marketers scaling their portfolio.',
    features: ['15 affiliate sites', '200 AI content pages/mo', 'Advanced SEO suite', 'A/B testing', 'All affiliate networks', 'Priority support'],
    cta: 'Start Free Trial',
    highlight: true,
  },
  {
    name: 'Agency',
    price: '$199',
    period: '/month',
    description: 'For agencies managing multiple client affiliate sites.',
    features: ['Unlimited sites', 'Unlimited AI content', 'White-label dashboard', 'Client management', 'API access', 'Dedicated support'],
    cta: 'Contact Sales',
    highlight: false,
  },
]

const STEPS = [
  { step: '01', title: 'Enter Your Keyword', desc: 'Type your niche keyword and let AI do the rest.' },
  { step: '02', title: 'AI Keyword Research', desc: '100+ keywords generated across topic clusters.' },
  { step: '03', title: 'Site Architecture', desc: 'Complete page hierarchy created automatically.' },
  { step: '04', title: 'Content Generation', desc: 'Full articles written and optimized for SEO.' },
  { step: '05', title: 'Preview & Customize', desc: 'Review your site and make final adjustments.' },
  { step: '06', title: 'Deploy Live', desc: 'Launch your affiliate site in one click.' },
]

export default function LandingPage() {
  return (
    <div className="overflow-x-hidden">
      <section className="relative bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950 text-white py-32 px-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-purple-500/20 border border-purple-500/30 rounded-full px-4 py-1.5 text-sm text-purple-300 mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Powered by GPT-4o · 500+ sites built this week
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
            Build Affiliate Sites{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              in Minutes
            </span>{' '}
            with AI
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Enter a keyword. Get a fully-built affiliate website with AI-written content, SEO optimization, affiliate CTAs, and email capture — ready to deploy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/dashboard/new"
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-xl text-lg hover:opacity-90 transition-opacity shadow-xl shadow-purple-900/50"
            >
              Build Your Site Free →
            </Link>
            <Link
              href="/dashboard"
              className="px-8 py-4 bg-white/10 backdrop-blur border border-white/20 text-white font-semibold rounded-xl text-lg hover:bg-white/20 transition-colors"
            >
              View Dashboard
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-500">No credit card required · Free tier available</p>
        </div>
      </section>

      <section className="py-24 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-500">From keyword to live affiliate site in 6 simple steps</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {STEPS.map((s) => (
              <div key={s.step} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-5xl font-black text-gray-100 mb-3 leading-none">{s.step}</div>
                <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Everything You Need to Succeed</h2>
            <p className="text-xl text-gray-500">A complete toolkit for building profitable affiliate sites at scale</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="group p-6 rounded-2xl border border-gray-200 hover:border-purple-300 hover:shadow-lg hover:shadow-purple-100 transition-all">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '10,000+', label: 'Sites Built' },
            { value: '500M+', label: 'AI Words Generated' },
            { value: '$2.4M', label: 'Affiliate Revenue' },
            { value: '4.9★', label: 'Average Rating' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-black mb-1">{s.value}</div>
              <div className="text-purple-200 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="py-24 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-500">Start free, scale as you grow</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {PRICING.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 border ${
                  plan.highlight
                    ? 'bg-gradient-to-b from-purple-600 to-blue-600 border-transparent text-white shadow-2xl shadow-purple-200 scale-105'
                    : 'bg-white border-gray-200'
                }`}
              >
                {plan.highlight && (
                  <div className="text-center mb-4">
                    <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</span>
                  </div>
                )}
                <h3 className={`text-xl font-bold mb-1 ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                <p className={`text-sm mb-4 ${plan.highlight ? 'text-purple-200' : 'text-gray-500'}`}>{plan.description}</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className={`text-5xl font-black ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>{plan.price}</span>
                  <span className={`text-sm ${plan.highlight ? 'text-purple-200' : 'text-gray-500'}`}>{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex items-center gap-2 text-sm ${plan.highlight ? 'text-purple-100' : 'text-gray-600'}`}>
                      <svg className={`w-4 h-4 flex-shrink-0 ${plan.highlight ? 'text-white' : 'text-green-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/dashboard/new"
                  className={`block text-center py-3 px-6 rounded-xl font-semibold text-sm transition-all ${
                    plan.highlight
                      ? 'bg-white text-purple-700 hover:bg-purple-50'
                      : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:opacity-90'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-gray-950 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Ready to Build Your First Affiliate Site?</h2>
          <p className="text-gray-400 text-xl mb-8">Join thousands of affiliate marketers growing their income with AI.</p>
          <Link
            href="/dashboard/new"
            className="inline-block px-10 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-xl text-lg hover:opacity-90 transition-opacity shadow-xl"
          >
            Get Started for Free →
          </Link>
        </div>
      </section>
    </div>
  )
}

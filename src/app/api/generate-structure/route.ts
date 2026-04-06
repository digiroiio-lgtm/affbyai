import { NextResponse } from 'next/server'
import { hasOpenAI, openai } from '@/lib/openai'
import { Page } from '@/lib/types'

function slug(str: string) {
  return str.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
}

function generateMockStructure(keyword: string): Page[] {
  const s = slug(keyword)
  const title = keyword.charAt(0).toUpperCase() + keyword.slice(1)

  return [
    {
      id: 'home',
      path: '/',
      title: `Best ${title} – Complete Buyer's Guide`,
      type: 'home',
    },
    {
      id: `pillar-${s}`,
      path: `/${s}`,
      title: `Best ${title} in 2024: Top Picks & Expert Reviews`,
      type: 'pillar',
    },
    {
      id: `review-${s}`,
      path: `/${s}-review`,
      title: `${title} Review: Tested & Ranked`,
      type: 'supporting',
    },
    {
      id: `best-${s}`,
      path: `/best-${s}`,
      title: `Best ${title} Products – Editor's Choice`,
      type: 'supporting',
    },
    {
      id: `comparison-${s}`,
      path: `/${s}-comparison`,
      title: `${title} Comparison: Which Is Right for You?`,
      type: 'supporting',
    },
    {
      id: `cost-${s}`,
      path: `/${s}-cost`,
      title: `How Much Does ${title} Cost? Full Pricing Guide`,
      type: 'supporting',
    },
    {
      id: `faq-${s}`,
      path: `/${s}-faq`,
      title: `${title} FAQ: Everything You Need to Know`,
      type: 'supporting',
    },
    {
      id: 'blog',
      path: '/blog',
      title: 'Blog – Tips, Reviews & Guides',
      type: 'blog',
    },
    {
      id: `blog-1`,
      path: `/blog/how-to-choose-${s}`,
      title: `How to Choose the Right ${title}: A Step-by-Step Guide`,
      type: 'blog',
    },
    {
      id: `blog-2`,
      path: `/blog/${s}-tips`,
      title: `10 Expert Tips for Getting the Most Out of Your ${title}`,
      type: 'blog',
    },
    {
      id: `blog-3`,
      path: `/blog/best-${s}-brands`,
      title: `Best ${title} Brands Ranked by Quality`,
      type: 'blog',
    },
    {
      id: `blog-4`,
      path: `/blog/${s}-vs-alternatives`,
      title: `${title} vs Alternatives: Which Should You Buy?`,
      type: 'blog',
    },
    {
      id: `blog-5`,
      path: `/blog/${s}-maintenance`,
      title: `${title} Care & Maintenance: Complete Guide`,
      type: 'blog',
    },
  ]
}

export async function POST(request: Request) {
  const { keyword, keywords } = await request.json()

  if (!keyword?.trim()) {
    return NextResponse.json({ error: 'Keyword is required' }, { status: 400 })
  }

  await new Promise((r) => setTimeout(r, 600 + Math.random() * 600))

  if (!hasOpenAI || !openai) {
    return NextResponse.json({ pages: generateMockStructure(keyword) })
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an SEO architect. Generate affiliate site structures as JSON.',
        },
        {
          role: 'user',
          content: `Generate a site structure for an affiliate site about "${keyword}".
          Top keywords: ${keywords?.slice(0, 20).join(', ')}.
          Return JSON: { pages: [{ id, path, title, type }] }
          Types: home, pillar, supporting, blog.
          Include: homepage, pillar page, review page, best products page, comparison, cost guide, FAQ, blog index + 5 blog posts.`,
        },
      ],
      response_format: { type: 'json_object' },
    })

    const data = JSON.parse(completion.choices[0].message.content || '{}')
    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ pages: generateMockStructure(keyword) })
  }
}

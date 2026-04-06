import { NextResponse } from 'next/server'
import { hasOpenAI, openai } from '@/lib/openai'
import { Page, SEOData } from '@/lib/types'

function generateMockSEO(keyword: string, pages: Page[]): SEOData {
  const baseUrl = 'https://your-site.com'
  const title = keyword.charAt(0).toUpperCase() + keyword.slice(1)

  const seoPages = pages.map((page) => ({
    path: page.path,
    meta_title: `${page.title} | ${title} Expert`,
    meta_description: `Discover the best ${keyword} options in 2024. Our expert reviews, comparison guides, and buying tips help you find the perfect ${keyword} for your needs and budget.`,
    schema: {
      '@context': 'https://schema.org',
      '@type': page.type === 'blog' ? 'BlogPosting' : 'WebPage',
      name: page.title,
      url: `${baseUrl}${page.path}`,
      description: `Expert guide to ${keyword} - reviews, comparisons, and buying advice.`,
    },
    og_tags: {
      'og:title': `${page.title} | ${title} Expert`,
      'og:description': `Find the best ${keyword} with our expert reviews and comparisons.`,
      'og:type': 'website',
      'og:url': `${baseUrl}${page.path}`,
    },
  }))

  const sitemapUrls = pages
    .map(
      (page) => `  <url>
    <loc>${baseUrl}${page.path}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page.type === 'home' ? '1.0' : page.type === 'pillar' ? '0.9' : '0.8'}</priority>
  </url>`
    )
    .join('\n')

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls}
</urlset>`

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml

Disallow: /api/
Disallow: /dashboard/`

  return { sitemap, robots_txt: robotsTxt, pages: seoPages }
}

export async function POST(request: Request) {
  const { keyword, pages } = await request.json() as { keyword: string; pages: Page[] }

  if (!keyword?.trim() || !pages?.length) {
    return NextResponse.json({ error: 'Keyword and pages are required' }, { status: 400 })
  }

  await new Promise((r) => setTimeout(r, 700 + Math.random() * 700))

  if (!hasOpenAI || !openai) {
    return NextResponse.json({ seo: generateMockSEO(keyword, pages) })
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an SEO specialist. Generate SEO data as JSON.',
        },
        {
          role: 'user',
          content: `Generate SEO data for an affiliate site about "${keyword}".
          Pages: ${JSON.stringify(pages.map((p) => ({ path: p.path, title: p.title, type: p.type })))}.
          Return JSON: { seo: { sitemap (xml string), robots_txt (string), pages: [{path, meta_title, meta_description, schema, og_tags}] } }`,
        },
      ],
      response_format: { type: 'json_object' },
    })

    const data = JSON.parse(completion.choices[0].message.content || '{}')
    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ seo: generateMockSEO(keyword, pages) })
  }
}

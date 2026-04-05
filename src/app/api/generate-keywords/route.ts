import { NextResponse } from 'next/server'
import { hasOpenAI, openai } from '@/lib/openai'
import { KeywordData } from '@/lib/types'

function generateMockKeywords(keyword: string): KeywordData {
  const base = keyword.toLowerCase()
  const longTail = [
    `best ${base} for beginners`,
    `top rated ${base} 2024`,
    `${base} under $100`,
    `${base} under $200`,
    `affordable ${base}`,
    `${base} for home use`,
    `${base} review`,
    `${base} comparison`,
    `${base} buying guide`,
    `how to choose ${base}`,
    `${base} pros and cons`,
    `${base} vs alternatives`,
    `best budget ${base}`,
    `premium ${base}`,
    `${base} for professionals`,
    `${base} for beginners`,
    `${base} amazon`,
    `${base} walmart`,
    `${base} sale`,
    `${base} discount`,
    `best ${base} brands`,
    `${base} features to look for`,
    `${base} maintenance`,
    `${base} troubleshooting`,
    `${base} accessories`,
    `${base} parts`,
    `${base} warranty`,
    `${base} customer reviews`,
    `${base} expert reviews`,
    `${base} ratings`,
    `is ${base} worth it`,
    `why buy ${base}`,
    `when to buy ${base}`,
    `where to buy ${base}`,
    `${base} online`,
    `${base} near me`,
    `${base} deals`,
    `${base} black friday`,
    `${base} cyber monday`,
    `${base} prime day`,
    `${base} 2024 model`,
    `${base} latest version`,
    `${base} upgrade`,
    `${base} replacement`,
    `${base} refurbished`,
    `${base} used`,
    `${base} vs similar product`,
    `${base} complete guide`,
    `${base} tips`,
    `${base} tricks`,
    `${base} hacks`,
    `${base} setup guide`,
    `${base} installation`,
    `${base} configuration`,
    `${base} settings`,
    `${base} customization`,
    `${base} performance`,
    `${base} efficiency`,
    `${base} durability`,
    `${base} reliability`,
    `${base} quality`,
    `${base} value for money`,
    `${base} cost`,
    `${base} price guide`,
    `${base} pricing`,
    `how much does ${base} cost`,
    `${base} monthly cost`,
    `${base} yearly cost`,
    `${base} running costs`,
    `${base} energy consumption`,
    `${base} noise level`,
    `${base} size comparison`,
    `${base} dimensions`,
    `${base} weight`,
    `${base} portability`,
    `${base} travel`,
    `${base} storage`,
    `${base} cleaning`,
    `${base} care`,
    `${base} longevity`,
    `how long does ${base} last`,
    `${base} lifespan`,
    `${base} safety`,
    `${base} certifications`,
    `${base} awards`,
    `${base} recognition`,
    `professional ${base}`,
    `commercial ${base}`,
    `industrial ${base}`,
    `${base} for small spaces`,
    `${base} for large homes`,
    `${base} for apartments`,
    `${base} for offices`,
    `${base} for studios`,
    `compact ${base}`,
    `full-size ${base}`,
    `mini ${base}`,
    `portable ${base}`,
    `wireless ${base}`,
    `smart ${base}`,
    `digital ${base}`,
    `automatic ${base}`,
    `manual ${base}`,
    `electric ${base}`,
  ]

  return {
    long_tail: longTail,
    topic_clusters: [
      {
        pillar: `Best ${keyword}`,
        supporting: [
          `Top 10 ${base} picks`,
          `${base} buyer's guide`,
          `${base} comparison chart`,
          `budget ${base} options`,
          `premium ${base} options`,
        ],
      },
      {
        pillar: `${keyword} Reviews`,
        supporting: [
          `${base} brand A review`,
          `${base} brand B review`,
          `${base} brand C review`,
          `${base} brand D review`,
          `${base} brand E review`,
        ],
      },
      {
        pillar: `${keyword} Buying Guide`,
        supporting: [
          `features to look for in ${base}`,
          `how to choose the right ${base}`,
          `${base} for beginners guide`,
          `${base} advanced tips`,
          `${base} mistakes to avoid`,
        ],
      },
      {
        pillar: `${keyword} Cost & Value`,
        supporting: [
          `${base} price range guide`,
          `is expensive ${base} worth it`,
          `best value ${base} picks`,
          `${base} total cost of ownership`,
          `save money on ${base}`,
        ],
      },
      {
        pillar: `${keyword} FAQs`,
        supporting: [
          `how to use ${base}`,
          `${base} common problems`,
          `${base} maintenance guide`,
          `${base} safety tips`,
          `${base} accessories guide`,
        ],
      },
    ],
    buyer_intent: [
      `buy ${base} online`,
      `${base} best price`,
      `${base} coupon code`,
      `${base} free shipping`,
      `${base} deal today`,
      `${base} on sale`,
      `order ${base}`,
      `${base} in stock`,
      `${base} fast delivery`,
      `cheapest ${base}`,
    ],
    faq_keywords: [
      `what is the best ${base}`,
      `how to choose ${base}`,
      `is ${base} worth buying`,
      `what to look for in ${base}`,
      `how long does ${base} last`,
      `what is the difference between ${base} types`,
      `how much should I spend on ${base}`,
      `what brand of ${base} is best`,
      `can you use ${base} every day`,
      `where is the best place to buy ${base}`,
    ],
    comparison_keywords: [
      `${base} vs alternative`,
      `${base} compared to similar`,
      `best ${base} brands ranked`,
      `${base} head to head`,
      `${base} side by side comparison`,
    ],
  }
}

export async function POST(request: Request) {
  const { keyword } = await request.json()

  if (!keyword?.trim()) {
    return NextResponse.json({ error: 'Keyword is required' }, { status: 400 })
  }

  // Simulate delay
  await new Promise((r) => setTimeout(r, 800 + Math.random() * 800))

  if (!hasOpenAI || !openai) {
    return NextResponse.json(generateMockKeywords(keyword))
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an SEO and affiliate marketing expert. Generate keyword research data as JSON.',
        },
        {
          role: 'user',
          content: `Generate keyword research for the niche: "${keyword}". 
          Return JSON with: long_tail (array of 100 keywords), topic_clusters (5-7 clusters with pillar and supporting arrays), buyer_intent (10 keywords), faq_keywords (10 keywords), comparison_keywords (5 keywords).`,
        },
      ],
      response_format: { type: 'json_object' },
    })

    const data = JSON.parse(completion.choices[0].message.content || '{}')
    return NextResponse.json(data)
  } catch {
    return NextResponse.json(generateMockKeywords(keyword))
  }
}

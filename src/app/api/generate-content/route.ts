import { NextResponse } from 'next/server'
import { hasOpenAI, openai } from '@/lib/openai'
import { Page, PageContent } from '@/lib/types'

function generateMockContent(keyword: string, page: Page): PageContent {
  const title = keyword.charAt(0).toUpperCase() + keyword.slice(1)

  return {
    h1: page.title,
    sections: [
      {
        h2: `Why ${title} Matters in 2024`,
        content: `In today's market, finding the right ${keyword} can make a significant difference in your daily life. With so many options available, it can be overwhelming to choose the right one. This guide breaks down everything you need to know to make an informed purchase decision that you won't regret. We've tested dozens of products to bring you only the best recommendations.`,
      },
      {
        h2: `Top Features to Look For`,
        content: `When shopping for ${keyword}, there are several key features you should always consider: build quality, performance metrics, ease of use, warranty coverage, and value for money. The best products excel in all these areas while staying within your budget. Look for brands that have established track records and positive customer reviews from verified buyers.`,
      },
      {
        h2: `Our Top Picks`,
        content: `After extensive testing and research, we've narrowed down the best ${keyword} options for different budgets and use cases. Whether you're a beginner just starting out or an experienced user looking for a premium upgrade, our picks have something for everyone. We update our recommendations regularly to ensure you always get the most current information.`,
      },
      {
        h2: `How We Test & Review`,
        content: `Our review process is thorough and unbiased. We purchase all products with our own funds and test them over multiple weeks in real-world conditions. We evaluate performance, durability, ease of use, and overall value. Our team includes industry experts who bring years of hands-on experience to each review.`,
      },
      {
        h2: `Price vs Value Analysis`,
        content: `Not every expensive product is worth the premium price, and not every budget option is a bargain. We analyze the true value proposition of each ${keyword} we review, factoring in long-term costs, build quality, and expected lifespan. Our value ratings help you understand where to spend and where to save.`,
      },
      {
        h2: `Common Mistakes to Avoid`,
        content: `Many buyers make the same mistakes when purchasing ${keyword}. These include buying based solely on price, ignoring user reviews, not considering their specific needs, and overlooking warranty terms. Our guide helps you avoid these pitfalls so you can make the best possible purchasing decision.`,
      },
    ],
    faq: [
      {
        question: `What is the best ${keyword} to buy?`,
        answer: `The best ${keyword} depends on your budget and specific needs. For most users, our top pick offers the best balance of quality and affordability. Check our detailed comparison table for personalized recommendations.`,
      },
      {
        question: `How much should I spend on ${keyword}?`,
        answer: `You can find quality ${keyword} at various price points. Budget options start around $50-100, mid-range products fall between $100-300, and premium options can exceed $500. We recommend spending at least mid-range for daily use to ensure durability.`,
      },
      {
        question: `Is expensive ${keyword} worth the price?`,
        answer: `Premium ${keyword} often justifies its higher price with better build quality, longer warranties, superior performance, and brand support. However, mid-range options often provide 90% of the performance at 60% of the cost.`,
      },
      {
        question: `Where is the best place to buy ${keyword}?`,
        answer: `Amazon offers the widest selection and competitive prices with easy returns. Best Buy and specialty retailers are great for hands-on testing. We recommend comparing prices across multiple retailers and looking for seasonal sales.`,
      },
      {
        question: `How long does ${keyword} typically last?`,
        answer: `Quality ${keyword} from reputable brands typically lasts 3-7 years with proper care and maintenance. Budget options may last 1-3 years. Always check the warranty period as an indicator of the manufacturer's confidence in their product.`,
      },
    ],
    affiliate_ctas: [
      {
        product_name: `Premium ${title} Pro X1`,
        rating: 4.8,
        price: '$249.99',
        affiliate_link: '#',
        network: 'Amazon',
      },
      {
        product_name: `${title} Elite Series`,
        rating: 4.6,
        price: '$179.99',
        affiliate_link: '#',
        network: 'Amazon',
      },
      {
        product_name: `Budget ${title} Starter`,
        rating: 4.3,
        price: '$89.99',
        affiliate_link: '#',
        network: 'Walmart',
      },
    ],
    comparison_table: {
      headers: ['Product', 'Rating', 'Price', 'Warranty', 'Best For'],
      rows: [
        [`Premium ${title} Pro X1`, '4.8/5', '$249.99', '2 years', 'Professional use'],
        [`${title} Elite Series`, '4.6/5', '$179.99', '1 year', 'Daily use'],
        [`Budget ${title} Starter`, '4.3/5', '$89.99', '6 months', 'Beginners'],
        [`${title} Value Pack`, '4.1/5', '$59.99', '1 year', 'Casual use'],
      ],
    },
  }
}

export async function POST(request: Request) {
  const { keyword, page } = await request.json() as { keyword: string; page: Page }

  if (!keyword?.trim() || !page) {
    return NextResponse.json({ error: 'Keyword and page are required' }, { status: 400 })
  }

  await new Promise((r) => setTimeout(r, 1000 + Math.random() * 1000))

  if (!hasOpenAI || !openai) {
    return NextResponse.json({ content: generateMockContent(keyword, page) })
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an affiliate content writer. Generate detailed affiliate site page content as JSON.',
        },
        {
          role: 'user',
          content: `Write content for an affiliate page about "${keyword}".
          Page: "${page.title}" at path "${page.path}" (type: ${page.type}).
          Return JSON: { content: { h1, sections: [{h2, content}], faq: [{question, answer}], affiliate_ctas: [{product_name, rating, price, affiliate_link, network}], comparison_table: {headers, rows} } }
          Include 5-6 sections, 5 FAQ items, 3 affiliate CTAs.`,
        },
      ],
      response_format: { type: 'json_object' },
    })

    const data = JSON.parse(completion.choices[0].message.content || '{}')
    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ content: generateMockContent(keyword, page) })
  }
}

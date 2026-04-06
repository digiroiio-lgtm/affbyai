export interface Site {
  id: string
  keyword: string
  status: 'draft' | 'generating' | 'ready' | 'deployed'
  created_at: string
  keywords: string[]
  structure: Page[]
  seo: SEOData
  affiliate_network: string
  email_provider: string
}

export interface Page {
  id: string
  path: string
  title: string
  type: 'pillar' | 'supporting' | 'blog' | 'home'
  content?: PageContent
  meta_title?: string
  meta_description?: string
}

export interface PageContent {
  h1: string
  sections: Section[]
  faq: FAQItem[]
  affiliate_ctas: AffiliateCTA[]
  comparison_table?: ComparisonTable
}

export interface Section {
  h2: string
  content: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface AffiliateCTA {
  product_name: string
  rating: number
  price: string
  affiliate_link: string
  network: string
}

export interface ComparisonTable {
  headers: string[]
  rows: string[][]
}

export interface SEOData {
  sitemap: string
  robots_txt: string
  pages: {
    path: string
    meta_title: string
    meta_description: string
    schema: object
    og_tags: object
  }[]
}

export interface KeywordData {
  long_tail: string[]
  topic_clusters: TopicCluster[]
  buyer_intent: string[]
  faq_keywords: string[]
  comparison_keywords: string[]
}

export interface TopicCluster {
  pillar: string
  supporting: string[]
}

import type { MetadataRoute } from 'next'
import { createClient } from '@supabase/supabase-js'
import { esteAscuns } from '@/lib/genuri-catalog'

const BASE = 'https://gigx.ro'

function slugArtist(nume: string): string {
  return (nume || '').toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/['\u2018\u2019\u0060]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const statice = ['', '/piata', '/roster', '/rosterfwd', '/bal', '/revelion', '/trending', '/termeni', '/confidentialitate', '/cookies']
  const intrari: MetadataRoute.Sitemap = statice.map((p) => ({
    url: BASE + p,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: p === '' ? 1 : 0.7,
  }))
  try {
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SECRET_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { auth: { persistSession: false } }
    )
    const { data: toti } = await supabase.from('oferta_artisti').select('nume, tip')
    for (const a of toti || []) {
      if (a.tip === 'intermediere' || esteAscuns(a.nume)) continue
      const slug = slugArtist(a.nume)
      if (!slug) continue
      intrari.push({ url: `${BASE}/a/${slug}`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.6 })
    }
  } catch {}
  return intrari
}

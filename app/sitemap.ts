import { MetadataRoute } from 'next';
import { getScooters } from '@/lib/supabase/client';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://arshenterprise.com';
  
  let scooterUrls: MetadataRoute.Sitemap = [];
  try {
    const scooters = await getScooters();
    scooterUrls = scooters.map((s) => ({
      url: `${baseUrl}/scooters/${s.slug}`,
      lastModified: new Date(s.updated_at || s.created_at),
      changeFrequency: 'weekly',
      priority: 0.8,
    }));
  } catch (e) {
    console.error(e);
  }

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/scooters`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...scooterUrls,
  ];
}

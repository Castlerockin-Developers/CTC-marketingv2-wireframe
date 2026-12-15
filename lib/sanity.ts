import { cache } from 'react';
import { createClient } from '@sanity/client';

// Read at build time only (static export): no token, published documents of a public dataset.
const projectId = process.env.SANITY_PROJECT_ID;
const client = projectId
  ? createClient({ projectId, dataset: process.env.SANITY_DATASET || 'production', apiVersion: '2025-01-01', useCdn: false, perspective: 'published' })
  : null;

/**
 * Runs a GROQ query that returns a list. Returns null when Sanity is not configured or has no documents yet,
 * so callers fall back to content/. Fetch errors throw on purpose: a broken CMS fails the build
 * (Vercel keeps the last good deploy) instead of quietly shipping the placeholder content.
 */
export const sanityList = cache(async (query: string): Promise<unknown[] | null> => {
  if (!client) return null;
  const docs = await client.fetch<unknown[]>(query);
  return docs.length ? docs : null;
});

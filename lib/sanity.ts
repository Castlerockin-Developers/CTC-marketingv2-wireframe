import { cache } from 'react';
import { createClient } from '@sanity/client';

// Read at build time only (static export): no token, published documents of a public dataset.
// Default to the public project id so builds work even when the host (Vercel) doesn't pass the env var.
const projectId = process.env.SANITY_PROJECT_ID || 'tclremib';
const client = projectId
  ? createClient({ projectId, dataset: process.env.SANITY_DATASET || 'production', apiVersion: '2025-01-01', useCdn: false, perspective: 'published' })
  : null;

/** Only the Vercel production build must fail on missing CMS content; staging (Cloudflare, other domain) and previews fall back. */
export const strictCms = process.env.VERCEL_ENV === 'production';

/**
 * Runs a GROQ query that returns a list. Returns null when Sanity is not configured or has no documents yet,
 * so callers fall back to content/. Fetch errors fail the production build on purpose (Vercel keeps the last good deploy);
 * elsewhere they log and fall back, so staging keeps working when Sanity is unreachable.
 */
export const sanityList = cache(async (query: string): Promise<unknown[] | null> => {
  if (!client) return null;
  try {
    const docs = await client.fetch<unknown[]>(query);
    return docs.length ? docs : null;
  } catch (e) {
    if (strictCms) throw e;
    console.warn(`[sanity] fetch failed, using fallback content: ${(e as Error).message}`);
    return null;
  }
});

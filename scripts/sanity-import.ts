/**
 * One-off: copies the site's local contests, desktop releases and FAQ groups into Sanity, so editors start from what is live.
 * Guides are not imported: their bodies are JSX in content/guides.tsx, and a Sanity guide with the same slug would replace them.
 * Safe to re-run: fixed document ids + createOrReplace, and Sanity de-duplicates uploaded images.
 *
 *   SANITY_PROJECT_ID=tclremib SANITY_WRITE_TOKEN=<editor token> npx -y tsx scripts/sanity-import.ts
 */
import { createReadStream } from 'node:fs';
import { createClient } from '@sanity/client';
import { CONTESTS, RELEASES } from '@/content/dummy';
import { FAQS } from '@/content/site';

const { SANITY_PROJECT_ID: projectId, SANITY_DATASET: dataset = 'production', SANITY_WRITE_TOKEN: token } = process.env;
if (!projectId || !token) throw new Error('Set SANITY_PROJECT_ID and SANITY_WRITE_TOKEN.');
const client = createClient({ projectId, dataset, token, apiVersion: '2025-01-01', useCdn: false });

// Ids with a dot are private in Sanity, so 1.4.17 → 1-4-17.
const id = (type: string, key: string) => `${type}-${key.replace(/[^a-zA-Z0-9-]/g, '-')}`;
const faq = (items: [string, string][]) => items.map(([question, answer], i) => ({ _key: `q${i}`, _type: 'faqItem', question, answer }));

async function main() {
  const tx = client.transaction();

  for (const c of CONTESTS) {
    const banner = c.banner
      ? { _type: 'image', alt: c.bannerAlt, asset: { _type: 'reference', _ref: (await client.assets.upload('image', createReadStream(`public${c.banner}`), { filename: c.banner.split('/').pop() }))._id } }
      : undefined;
    tx.createOrReplace({
      _id: id('contest', c.slug), _type: 'contest', name: c.name, slug: { _type: 'slug', current: c.slug }, startsAt: c.startsAt, minutes: c.minutes,
      deadline: c.deadline, resultsOn: c.resultsOn, format: c.format, eligibility: c.eligibility, languages: c.languages,
      eliteRanks: c.eliteRanks, growthRanks: c.growthRanks, ...(banner && { banner }),
      results: c.results.map(([rank, participant, college, points], i) => ({ _key: `r${i}`, _type: 'result', rank: Number(rank), participant, college, points: Number(points) })),
      faq: faq(c.faq),
    });
  }

  for (const r of RELEASES) {
    tx.createOrReplace({ _id: id('release', r.v), _type: 'release', version: r.v, date: r.date, summary: r.summary, students: r.students, colleges: r.colleges, fixes: r.fixes });
  }

  for (const [group, items] of Object.entries(FAQS)) {
    tx.createOrReplace({ _id: id('faqGroup', group), _type: 'faqGroup', group, items: faq(items) });
  }

  const res = await tx.commit();
  console.log(`Imported ${res.results.length} documents (${CONTESTS.length} contests, ${RELEASES.length} releases, ${Object.keys(FAQS).length} FAQ groups).`);
}

main().catch((e) => { console.error(e); process.exit(1); });

/**
 * One-off: replaces the AI-made guide covers with real product screenshots (public/images/app, as on crackthecampus.com)
 * and makes the real author the one the live site uses: the Crack The Campus team (logo, About-page description, company LinkedIn).
 * Removes the two sample authors. Only touches each guide's cover and author fields.
 *
 *   SANITY_PROJECT_ID=tclremib SANITY_WRITE_TOKEN=<editor token> npx -y tsx scripts/sanity-live-assets.ts
 */
import { createReadStream } from 'node:fs';
import { createClient } from '@sanity/client';

const { SANITY_PROJECT_ID: projectId, SANITY_DATASET: dataset = 'production', SANITY_WRITE_TOKEN: token } = process.env;
if (!projectId || !token) throw new Error('Set SANITY_PROJECT_ID and SANITY_WRITE_TOKEN.');
const client = createClient({ projectId, dataset, token, apiVersion: '2025-01-01', useCdn: false });

const upload = async (file: string) => (await client.assets.upload('image', createReadStream(`public/${file}`), { filename: file.split('/').pop() }))._id;
const image = (ref: string, alt?: string) => ({ _type: 'image', asset: { _type: 'reference', _ref: ref }, ...(alt && { alt }) });

// guide slug → [screenshot, alt text]
const COVERS: Record<string, [string, string]> = {
  'how-to-prepare-for-campus-placement': ['dashboard', 'Crack The Campus student dashboard with continue-learning cards and weekly test scores'],
  'capgemini-game-based-aptitude-test': ['assessments', 'Assessments screen in Crack The Campus listing an upcoming Capgemini test and campus drives'],
  'what-is-a-proctored-exam': ['question', 'Timed test question with answer options and a question palette in the Crack The Campus app'],
  'time-speed-distance': ['results', 'Results screen listing ranked, campus and practice test scores'],
  'pseudo-code-questions': ['coding', 'Coding exercise with editor and passing test cases'],
  'fresher-resume-format': ['profile', 'Student profile with skills, CTC Score and activity in Crack The Campus'],
  'hr-interview-questions': ['prep', 'Prep Desk listing company-wise tracks for Amazon, Capgemini, Wipro, Infosys and TCS'],
  'improve-college-placement-record': ['ctc-score', 'Gold-tier CTC Score shield beside weekly test scores'],
};
const WRITTEN = ['how-to-prepare-for-campus-placement', 'capgemini-game-based-aptitude-test', 'what-is-a-proctored-exam'];

async function main() {
  const logo = await upload('ctc-icon.png');
  const shots: Record<string, string> = {};
  for (const [shot] of Object.values(COVERS)) shots[shot] = await upload(`images/app/${shot}.webp`);

  const tx = client.transaction();
  tx.createOrReplace({
    _id: 'author-ctc-team', _type: 'author', name: 'Crack The Campus team', role: 'Editorial',
    bio: 'Crack The Campus is a campus-to-career platform based in Bengaluru, built for engineering students and the colleges that train them.',
    linkedin: 'https://in.linkedin.com/company/crackthecampus',
    photo: image(logo),
  });
  for (const [slug, [shot, alt]] of Object.entries(COVERS)) tx.patch(`guide-${slug}`, (p) => p.set({ cover: image(shots[shot], alt) }));
  for (const slug of WRITTEN) tx.patch(`guide-${slug}`, (p) => p.set({ author: { _type: 'reference', _ref: 'author-ctc-team' } }));
  tx.delete('author-sample-1').delete('author-sample-2'); // same transaction drops the last references to them
  const res = await tx.commit();
  console.log(`Done: ${res.results.length} changes.`);
}

main().catch((e) => { console.error(e); process.exit(1); });

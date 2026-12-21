import HomeV2, { DRAFT_META } from '../home-v2/HomeV2';

// same draft as /home-v2/, with the home page's centred hero over the violet flow video
export const metadata = { ...DRAFT_META, title: { absolute: 'Home v5, flow video hero (draft) | Crack The Campus' } };
export default function Page() { return <HomeV2 variant="flow" />; }

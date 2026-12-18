import HomeV2, { DRAFT_META } from '../home-v2/HomeV2';

// same draft as /home-v2/, with the gradient wave hero instead of painted art
export const metadata = { ...DRAFT_META, title: { absolute: 'Home v3, wave hero (draft) | Crack The Campus' } };
export default function Page() { return <HomeV2 variant="wave" />; }

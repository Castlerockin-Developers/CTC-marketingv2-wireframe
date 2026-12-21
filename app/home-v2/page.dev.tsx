import HomeV2, { DRAFT_META } from './HomeV2';

// gradient wave hero
export const metadata = { ...DRAFT_META, title: { absolute: 'Home v2, wave hero (draft) | Crack The Campus' } };
export default function Page() { return <HomeV2 variant="wave" />; }

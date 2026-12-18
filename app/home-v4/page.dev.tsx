import HomeV2, { DRAFT_META } from '../home-v2/HomeV2';

// same draft as /home-v2/, product-led: centred copy with a segmented switcher, the audience's real app screen rising from the hero's bottom edge
export const metadata = { ...DRAFT_META, title: { absolute: 'Home v4, product stage hero (draft) | Crack The Campus' } };
export default function Page() { return <HomeV2 variant="stage" />; }

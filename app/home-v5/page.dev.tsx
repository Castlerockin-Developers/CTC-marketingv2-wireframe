import HomeV2, { DRAFT_META } from '../home-v2/HomeV2';

// same draft as /home-v2/, product-led: copy left, a browser window bleeding off the right whose tabs are the audience switcher
export const metadata = { ...DRAFT_META, title: { absolute: 'Home v5, product window hero (draft) | Crack The Campus' } };
export default function Page() { return <HomeV2 variant="window" />; }

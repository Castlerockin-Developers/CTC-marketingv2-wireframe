import Link from 'next/link';
import { Thanks, THANKS_META } from '@/components/thanks';
import { LOGIN_URL } from '@/content/site';
import { ROUTES } from '@/content/routes';

// Content doc §5.4: checkout can send buyers here.
export const metadata = { title: 'Payment Successful', ...THANKS_META };

export default function PaymentSuccess() {
  return (
    <Thanks h1="Payment successful" next={[
      { t: 'Start practicing', icon: 'spark', b: 'Your new limits are live in the web app.', href: LOGIN_URL, link: 'Go to my dashboard' },
      { t: 'Download the desktop app', icon: 'dl', b: 'For proctored mocks and contests.', href: ROUTES.download, link: 'Download' },
    ]}>
      <p>Your plan is active, and a receipt has been sent to your email.</p>
      <p className="text-[15px] text-muted">Refunds: see our <Link href={ROUTES.refund}>Refund &amp; cancellation policy</Link>.</p>
    </Thanks>
  );
}

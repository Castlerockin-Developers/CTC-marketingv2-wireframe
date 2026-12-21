import { Cards, Hero, Page, Split, Steps } from '@/components/blocks';
import { FeedbackWin, InterviewWin } from '@/components/ui';
import { SIGNUP_URL } from '@/content/site';
import { ROUTES } from '@/content/routes';

// Copy doc §6 "AI interviews", expanded into its own page. Bracketed values are still to confirm, as in the doc.
export const metadata = {
  title: { absolute: 'AI Mock Interview Practice for Freshers | Crack The Campus' },
  description: 'Practice technical and HR interviews with an AI interviewer that asks follow-up questions and gives you a structured report on what to improve.',
  alternates: { canonical: ROUTES.aiInterviewer },
};

export default function AiInterviewer() {
  return (
    <Page
      faq={{ h: 'AI Interviewer FAQs', items: [
        ['Which interviews can I practice?', 'Technical interviews with role-based questions for software engineering and other fresher roles, and HR interviews with common questions such as “Tell me about yourself” and “Why should we hire you?”.'],
        ['Does it ask follow-up questions?', 'Yes. Like a real panel, the AI Interviewer asks follow-ups based on the answers you give.'],
        ['What do I get after an interview?', 'A structured report on content, clarity and communication [confirm criteria], showing which answers to rework first.'],
        ['Is the AI Interviewer free?', 'You can try a free AI mock interview. [Confirm free access and plan limits.]'],
        ['Does it replace a human interviewer?', 'No. AI feedback helps you prepare. It doesn’t replace a human interviewer or guarantee a selection.'],
      ] }}
      band={{ h: 'Walk into your next interview having done it before', p: 'Run a mock interview for the role you want, then work through your report.', cta: ['Try a free AI mock interview', SIGNUP_URL] }}
      sticky={['AI Interviewer', 'New', 'Try it free', SIGNUP_URL]}>
      <Hero crumb={[['Home', ROUTES.home], ['AI Interviewer']]} eyebrow="AI Interviewer · New" h1="Practice your interview with an AI interviewer"
        sub={<><span className="m:hidden">Clearing the test is only half the drive. </span>The AI Interviewer runs a realistic mock interview<span className="m:hidden"> for the role you’re applying for</span>, asks follow-up questions<span className="m:hidden"> based on your answers,</span> and gives you a <span className="m:hidden">structured </span>report<span className="m:hidden"> on what to improve</span>.</>}
        cta={['Try a free AI mock interview', SIGNUP_URL]} link={['See how it works', '#how']} micro="AI feedback helps you prepare. It doesn’t replace a human interviewer or guarantee a selection." visual={<InterviewWin />} />

      <Cards h="Both rounds after the test" p="Most drives end with a technical interview and an HR interview. Practice both until they feel familiar."
        items={[
          { t: 'Technical interview', b: 'Role-based questions for software engineering and other fresher roles, with follow-ups like a real panel.' },
          { t: 'HR interview', b: 'Common questions such as “Tell me about yourself” and “Why should we hire you?”, practiced until your answers sound natural.' },
          { t: 'Structured feedback', b: 'A report on content, clarity and communication, showing which answers to rework first.' },
        ]} />

      <Steps alt id="how" h="How it works" p="One mock interview, start to finish." items={[
        ['Pick your role and round', 'Choose the role you’re applying for, then a technical or HR round.'],
        ['Answer out loud', 'The AI Interviewer asks questions the way a panel would.'],
        ['Handle the follow-ups', 'It asks follow-up questions based on what you just said.'],
        ['Read your report', 'See which answers to rework first, then run it again.'],
      ]} cta={['Try a free AI mock interview', SIGNUP_URL]} />

      <Split h="Know which answers to rework first" p="After every interview you get a structured report, so your next practice session starts where you were weakest."
        bullets={['Content: did you answer what was asked', 'Clarity: was the answer easy to follow', 'Communication: how you came across']}
        visual={<FeedbackWin />} link={['Start with company prep', ROUTES.prep]} />
    </Page>
  );
}

import type { ReactElement } from 'react';
import Container from '@components/layout/container.tsx';
import ExternalLink from '@components/ui/external-link.tsx';
import SectionLabel from '@components/ui/section-label.tsx';
import SerifAccent from '@components/ui/serif-accent.tsx';
import { portfolioConfig } from '@models/config/portfolio.config.ts';

export const ContactSection = (): ReactElement => {
  return (
    <section
      className="relative scroll-mt-0 overflow-hidden bg-electric text-white dark:bg-charcoal dark:text-warm"
      id="contact"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[17rem] -right-[17rem] hidden h-[38rem] w-[38rem] rounded-full bg-pink/20 dark:block lg:-bottom-[18rem] lg:-right-[8rem]"
      />
      <Container className="py-24 sm:py-28 lg:pb-20 lg:pt-32">
        <SectionLabel className="relative text-white/90 dark:text-warm/55" label="Contact" />
        <h2 className="reveal relative mt-10 max-w-[68rem] text-[clamp(3.65rem,8vw,7.25rem)] font-normal leading-[0.88] tracking-[-0.075em]">
          Let&#39;s <SerifAccent className="dark:text-pink">talk</SerifAccent>.
        </h2>
        <div className="relative mt-10 flex flex-col gap-8 border-t border-white/25 pt-7 text-xs sm:mt-24 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-[28rem] leading-5 text-white/90 dark:text-warm/65">
            Whether it&#39;s Java, architecture, an interesting technical challenge or a conversation about why your
            home automation has become unnecessarily complicated; feel free to reach out.
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-6 font-semibold">
            <ExternalLink
              className="group inline-flex items-center gap-2 bg-white px-7 py-5 text-sm text-electric transition-colors hover:bg-acid hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white dark:bg-pink dark:text-night dark:hover:bg-warm dark:focus-visible:outline-pink"
              href={portfolioConfig.social.linkedIn.href}
            >
              Start a conversation on LinkedIn
            </ExternalLink>
            <ExternalLink
              className="group underline decoration-white/50 underline-offset-4 transition-colors hover:text-acid focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white dark:decoration-white/25 dark:hover:text-pink dark:focus-visible:outline-pink"
              href={portfolioConfig.social.github.href}
            >
              {portfolioConfig.social.github.label}
            </ExternalLink>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactSection;

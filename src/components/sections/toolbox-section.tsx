import type { ReactElement } from 'react';
import Container from '@components/layout/container.tsx';
import SectionLabel from '@components/ui/section-label.tsx';
import SerifAccent from '@components/ui/serif-accent.tsx';
import { portfolioConfig } from '@models/config/portfolio.config.ts';

export const ToolboxSection = (): ReactElement => {
  return (
    <section className="bg-paper text-ink dark:bg-night dark:text-warm" id="toolbox">
      <Container className="py-24 sm:py-28 lg:py-36">
        <div className="grid gap-8 lg:grid-cols-12">
          <SectionLabel className="text-ink/65 dark:text-warm/50 lg:col-span-3" label="Toolbox" />
          <h2 className="reveal max-w-[52rem] text-[clamp(2.5rem,4.2vw,3.75rem)] font-normal leading-[0.96] tracking-[-0.06em] lg:col-span-8 lg:col-start-4">
            Deep backend roots. Broad <SerifAccent className="text-electric dark:text-pink">product</SerifAccent>{' '}
            context.
          </h2>
        </div>

        <div className="mt-16 grid border-l border-t border-ink/15 dark:border-white/15 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {portfolioConfig.toolbox.map((group) => (
            <section
              className="reveal border-b border-r border-ink/15 p-5 dark:border-white/15 sm:p-6"
              key={group.label}
            >
              <h3 className="text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-electric dark:text-pink">
                {group.label}
              </h3>
              <ul className="mt-4 space-y-1 text-sm leading-6 text-ink/75 dark:text-warm/70">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ToolboxSection;

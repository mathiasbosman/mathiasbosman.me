import type { ReactElement } from 'react';
import Container from '@components/layout/container.tsx';
import { portfolioConfig } from '@models/config/portfolio.config.ts';
import SectionLabel from '@components/ui/section-label.tsx';
import SerifAccent from '@components/ui/serif-accent.tsx';

export const AboutSection = (): ReactElement => {
  return (
    <section className="relative overflow-hidden bg-acid text-ink dark:bg-pink dark:text-night" id="about">
      <Container className="py-24 sm:py-28 lg:pb-20 lg:pt-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <SectionLabel className="text-ink/65 dark:text-night/90 lg:col-span-3" label="Beyond the commit" />
          <div className="lg:col-span-8 lg:col-start-4">
            <h2 className="reveal max-w-[50rem] text-[clamp(2.5rem,4.2vw,3.75rem)] font-normal leading-[0.96] tracking-[-0.06em]">
              There&#39;s <SerifAccent>more to life than Java</SerifAccent>. Apparently.
            </h2>
            <div className="mt-10 grid gap-6 text-base leading-7 text-ink dark:text-night sm:grid-cols-2 sm:gap-10">
              <p>
                My interest in technology started in the late nineties with Game Maker, eventually leading me through
                Pascal, PHP and Java. What started as a hobby turned into a career.
              </p>
              <p>
                Outside of software development, I&#39;m a trained stage-lighting technician, an enthusiastic swimmer
                and runner, and someone who probably spends too much time tinkering with home automation and networking.
              </p>
              <p>
                I also enjoy motorcycles, theatre and theme parks. And yes, sometimes I automate things that really
                don&#39;t need automating.
              </p>
            </div>
            <ul className="mt-10 flex flex-wrap gap-2">
              {portfolioConfig.about.interests.map((interest) => (
                <li
                  className="bg-ink px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-acid dark:bg-night dark:text-pink"
                  key={interest}
                >
                  {interest}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;

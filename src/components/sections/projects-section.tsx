import type { ReactElement } from 'react';
import Container from '@components/layout/container.tsx';
import SectionLabel from '@components/ui/section-label.tsx';
import SerifAccent from '@components/ui/serif-accent.tsx';
import { portfolioConfig } from '@models/config/portfolio.config.ts';

export const ProjectsSection = (): ReactElement => {
  return (
    <section className="scroll-mt-0 bg-mist text-ink dark:bg-charcoal dark:text-warm" id="projects">
      <Container className="grid gap-16 py-24 sm:py-28 lg:grid-cols-12 lg:gap-10 lg:py-32">
        <div className="lg:col-span-4">
          <SectionLabel className="text-ink/65 dark:text-warm/50" label="Selected projects" />
          <h2 className="reveal mt-10 max-w-[24rem] text-[clamp(2.5rem,4.2vw,3.75rem)] font-normal leading-[0.95] tracking-[-0.06em]">
            Things I build because I&#39;m <SerifAccent className="text-electric dark:text-pink">curious</SerifAccent>.
          </h2>
          <p className="mt-8 max-w-[22rem] text-sm leading-6 text-ink/65 dark:text-warm/55">
            Not every project needs a business case. Sometimes I just want to explore a technology, solve an annoying
            problem or find out whether an idea actually works.
            <br />
            Here are a few of those experiments.
          </p>
        </div>

        <ol className="border-t border-ink/15 dark:border-white/15 lg:col-span-7 lg:col-start-6">
          {portfolioConfig.projects.map((project, index) => (
            <li
              className="reveal group border-b border-ink/15 transition-colors hover:bg-paper/60 dark:border-white/15 dark:hover:bg-white/5"
              key={project.link.label}
            >
              <a
                className="grid grid-cols-[2rem_1fr_auto] gap-x-4 gap-y-2 px-3 py-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric dark:focus-visible:outline-pink sm:grid-cols-[2.5rem_1fr_auto] sm:py-8"
                href={project.link.href}
                rel="noreferrer"
                target="_blank"
              >
                <span className="pt-1 text-[0.6875rem] font-bold tracking-[0.15em] text-electric-dark dark:text-pink">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="block text-xl font-medium tracking-[-0.035em] transition-colors group-hover:text-electric dark:group-hover:text-pink sm:text-2xl">
                    {project.link.label}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-ink/65 dark:text-warm/55">
                    {project.description}
                  </span>
                  <span className="mt-4 block text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-ink/65 dark:text-warm/60">
                    {project.stack.join(' · ')}
                  </span>
                </span>
                <span className="flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-ink/65 dark:text-warm/60">
                  <span className="hidden sm:inline">GitHub</span>
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 text-ink transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 dark:text-warm"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.75"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
};

export default ProjectsSection;

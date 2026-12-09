import type { ReactElement } from 'react';
import profilePicture from '@assets/images/mathias_corp.webp';
import Container from '@components/layout/container.tsx';
import ExternalLink from '@components/ui/external-link.tsx';
import { portfolioConfig } from '@models/config/portfolio.config.ts';

export const HeroSection = (): ReactElement => {
  return (
    <section className="relative overflow-hidden bg-paper text-ink dark:bg-night dark:text-warm" id="hero">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[24rem] -top-[26rem] h-[47rem] w-[47rem] rounded-full border border-electric/25 dark:border-pink/55 sm:-right-[20rem] sm:-top-[28rem] lg:-right-[16rem] lg:-top-[30rem] lg:h-[58rem] lg:w-[58rem]"
      />
      <Container className="relative pb-8 pt-16 sm:pt-20 lg:pb-10 lg:pt-24">
        <div className="grid items-center gap-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-2 text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-ink/65 dark:text-warm/55">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-electric dark:bg-pink" />
              Java software developer · Belgium
            </p>
            <h1 className="mt-8 max-w-[48rem] text-[clamp(3.65rem,7.3vw,6.75rem)] font-semibold leading-[0.88] tracking-[-0.075em] sm:mt-10">
              <span className="block">Making</span>
              <span className="block">
                <span className="font-serif font-normal italic tracking-[-0.045em] text-electric dark:text-pink">
                  complex systems
                </span>{' '}
                work.
              </span>
            </h1>
            <p className="mt-10 max-w-[34rem] text-base leading-7 text-ink/70 dark:text-warm/65 sm:text-lg sm:leading-8">
              Hey, I’m Mathias, a Java developer from Belgium with a soft spot for backend architecture, complex
              business logic and figuring out how things work.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-8">
              <a
                className="bg-ink px-6 py-4 text-xs font-semibold text-white transition-colors hover:bg-electric focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric dark:bg-pink dark:text-night dark:hover:bg-warm dark:focus-visible:outline-pink"
                href="#work"
              >
                Explore my work{' '}
                <span aria-hidden="true" className="ml-3">
                  &darr;
                </span>
              </a>
              <ExternalLink
                className="group text-xs font-semibold underline decoration-ink/40 underline-offset-4 transition-colors hover:text-electric focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric dark:text-warm dark:decoration-white/25 dark:hover:text-pink dark:focus-visible:outline-pink"
                href={portfolioConfig.social.github.href}
              >
                {portfolioConfig.social.github.label}
              </ExternalLink>
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-10">
            <div className="relative mx-auto w-[min(82vw,24rem)] lg:mr-0 lg:w-full lg:max-w-[25rem]">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-4 bg-acid dark:bg-pink sm:translate-x-4 sm:translate-y-5"
              />
              <figure className="group relative rotate-[1.5deg] border-[0.375rem] border-ink bg-ink hover:rotate-0 motion-safe:transition-transform motion-safe:duration-300 dark:border-warm/90 dark:bg-night">
                <img
                  alt="Portrait of Mathias Bosman"
                  className="aspect-[4/5] w-full bg-mist object-cover contrast-[1.05] grayscale transition duration-300 group-hover:grayscale-0"
                  decoding="async"
                  height="1000"
                  src={profilePicture}
                  width="800"
                />
                <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 py-2 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-white/80 sm:tracking-[0.12em]">
                  <span className="whitespace-nowrap">Based near Dendermonde</span>
                  <span className="whitespace-nowrap">BE · 50.98° N</span>
                </figcaption>
              </figure>
              <p
                aria-hidden="true"
                className="absolute -right-8 top-1/2 hidden -translate-y-1/2 text-[0.6875rem] font-bold uppercase tracking-[0.2em] text-ink/55 [writing-mode:vertical-rl] dark:text-warm/45 xl:block"
              >
                Backend · product · systems
              </p>
            </div>
          </div>
        </div>

        <dl className="mt-16 grid border-t border-ink/15 dark:border-white/15 sm:grid-cols-3 lg:mt-24">
          {portfolioConfig.hero.stats.map((stat) => (
            <div
              className="flex flex-col gap-1 border-b border-ink/15 py-6 dark:border-white/15 sm:border-b-0 sm:pr-6"
              key={stat.label}
            >
              <dt className="order-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-ink/65 dark:text-warm/60">
                {stat.label}
              </dt>
              <dd className="order-1 text-4xl font-semibold tracking-[-0.06em] text-electric dark:text-pink sm:text-5xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
};

export default HeroSection;

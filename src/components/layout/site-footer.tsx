import type { ReactElement } from 'react';
import Container from '@components/layout/container.tsx';
import ExternalLink from '@components/ui/external-link.tsx';
import { portfolioConfig } from '@models/config/portfolio.config.ts';

export const SiteFooter = (): ReactElement => {
  return (
    <footer className="bg-ink text-white dark:bg-[#07080c] dark:text-warm">
      <Container className="grid min-h-[4.75rem] grid-cols-2 items-center gap-4 py-5 text-[0.6875rem] sm:grid-cols-3">
        <a
          aria-label="MB. — Mathias Bosman, back to top"
          className="w-fit text-sm font-bold tracking-[-0.04em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          href="#top"
        >
          MB<span className="text-acid dark:text-pink">.</span>
        </a>
        <p className="order-3 col-span-2 text-white/50 sm:order-none sm:col-span-1 sm:text-center">
          © {new Date().getFullYear()} Mathias Bosman ·{' '}
          <ExternalLink
            className="group text-white/70 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            href={portfolioConfig.social.source.href}
          >
            {portfolioConfig.social.source.label}
          </ExternalLink>
        </p>
        <a
          className="justify-self-end text-white/70 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          href="#top"
        >
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </Container>
    </footer>
  );
};

export default SiteFooter;

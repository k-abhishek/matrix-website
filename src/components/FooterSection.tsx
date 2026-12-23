import React from 'react';
import { APP_LINKS } from '../config/appLinks';

export const FooterSection: React.FC = () => {
  return (
    <footer
      id="start"
      className="relative z-40 overflow-hidden border-t border-dark-border bg-dark-surface pt-[clamp(72px,10vw,140px)] text-dark-ink"
    >
      <div className="mx-auto w-[min(1180px,100%-40px)]">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-dark-rule pb-[72px]">
          <h2 className="m-0 max-w-[13ch] text-[clamp(2.4rem,6vw,4.8rem)] text-dark-ink">
            Give your agents a job, and a limit.
          </h2>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={APP_LINKS.login}
              className="text-base font-semibold text-dark-muted no-underline transition-colors hover:text-dark-ink"
            >
              Sign in
            </a>
            <a
              href={APP_LINKS.signup}
              className="inline-block rounded-md border-2 border-dark-ink bg-dark-ink px-[22px] py-[11px] font-sans text-base font-semibold text-dark-surface no-underline transition-opacity hover:opacity-90"
            >
              Start free
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 py-14 min-[801px]:grid-cols-[2fr_1fr_1fr]">
          <p className="col-span-2 max-w-[58ch] text-dark-muted min-[801px]:col-span-1">
            Agents that answer from your knowledge, work in your tools and ask before
            risky actions.
          </p>
          <nav aria-label="Product">
            <h3 className="mb-3 text-[1.1rem] text-dark-ink">Product</h3>
            <a
              href="#flow"
              className="block py-1.5 text-dark-muted no-underline hover:text-dark-ink hover:underline"
            >
              Approvals
            </a>
            <a
              href="#connect"
              className="block py-1.5 text-dark-muted no-underline hover:text-dark-ink hover:underline"
            >
              Connectors
            </a>
            <a
              href="#build"
              className="block py-1.5 text-dark-muted no-underline hover:text-dark-ink hover:underline"
            >
              Agent builder
            </a>
          </nav>
          <nav aria-label="Platform">
            <h3 className="mb-3 text-[1.1rem] text-dark-ink">Platform</h3>
            <a
              href="#knowledge"
              className="block py-1.5 text-dark-muted no-underline hover:text-dark-ink hover:underline"
            >
              Knowledge graph
            </a>
            <a
              href="#know"
              className="block py-1.5 text-dark-muted no-underline hover:text-dark-ink hover:underline"
            >
              Traceable search
            </a>
            <a
              href="#control"
              className="block py-1.5 text-dark-muted no-underline hover:text-dark-ink hover:underline"
            >
              Admin controls
            </a>
          </nav>
        </div>

        <div className="flex items-center justify-between border-t border-dark-border py-4 text-dark-muted">
          <span>© 2026 Matrix</span>
          <a
            href="#smooth-content"
            className="py-1.5 text-dark-muted no-underline hover:text-dark-ink hover:underline"
          >
            Back to top
          </a>
        </div>
      </div>

      <svg
        className="mx-auto mt-6 block w-[min(1180px,100%-40px)] fill-dark-ink font-display text-[270px] font-semibold"
        viewBox="0 0 1000 250"
        aria-hidden="true"
      >
        <text
          x="500"
          y="232"
          textAnchor="middle"
          textLength="990"
          lengthAdjust="spacingAndGlyphs"
        >
          Matrix
        </text>
      </svg>
    </footer>
  );
};

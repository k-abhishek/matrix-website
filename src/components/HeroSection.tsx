import React from 'react';
import { APP_LINKS } from '../config/appLinks';

const heroTools = ['Google Workspace', 'Slack', 'GitHub', 'Notion'];

export const HeroSection: React.FC = () => {
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-paper pb-16 pt-[104px] text-ink">
      <div className="mx-auto w-[min(1180px,100%-40px)]">
        <div className="mx-auto max-w-[760px] text-center">
          <h1 className="mx-auto max-w-[14ch] text-[clamp(2.8rem,6.4vw,5.25rem)] leading-[1.04] tracking-[-0.03em] text-ink">
            AI agents that ask before they act.
          </h1>
          <p className="mx-auto mt-6 max-w-[54ch] text-[1.2rem] leading-[1.55] text-gray">
            Matrix lets your team build agents that answer from your own
            knowledge, work across your tools, and wait for approval on actions
            you mark as risky.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={APP_LINKS.signup}
              className="inline-block rounded-md border-2 border-ink bg-ink px-[22px] py-[11px] font-sans text-base font-semibold text-paper no-underline transition-opacity hover:opacity-85"
            >
              Start free
            </a>
            <a
              href="#flow"
              className="inline-block rounded-md border border-line bg-paper px-[22px] py-[11px] font-sans text-base font-semibold text-ink no-underline transition-colors hover:bg-mist"
            >
              See how approvals work
            </a>
          </div>

          <div
            className="mt-7 flex flex-wrap items-center justify-center gap-2 text-[0.85rem] text-gray"
            aria-label="Connected tools"
          >
            <span>Works with</span>
            {heroTools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-line bg-mist px-3 py-0.5 font-medium text-ink"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Centered Workspace Canvas */}
        <div className="shell relative mx-auto mt-12 max-w-[980px]">
          <div className="overflow-hidden rounded-[16px] border border-line bg-paper text-left text-[0.95rem] text-ink shadow-[0_24px_60px_-28px_rgba(0,0,0,0.16)]">
            <div className="flex items-center justify-between border-b border-line bg-mist/60 px-5 py-3">
              <span className="font-semibold text-ink">Matrix workspace</span>
              <span className="text-[0.8rem] text-gray">
                Grounded RAG · Guardrails active
              </span>
            </div>

            <div className="grid grid-cols-1 min-[801px]:grid-cols-[200px_1fr]">
              <div
                className="hidden content-start gap-1 border-r border-line bg-mist p-[18px] min-[801px]:grid"
                aria-hidden="true"
              >
                <span className="rounded-md bg-ink px-2.5 py-1.5 text-paper">
                  Chat
                </span>
                <span className="rounded-md px-2.5 py-1.5 text-gray">
                  Agents
                </span>
                <span className="rounded-md px-2.5 py-1.5 text-gray">
                  Knowledge
                </span>
                <span className="rounded-md px-2.5 py-1.5 text-gray">
                  Search
                </span>
                <span className="rounded-md px-2.5 py-1.5 text-gray">
                  Connectors
                </span>
                <span className="rounded-md px-2.5 py-1.5 text-gray">
                  Guardrails
                </span>
              </div>

              <div className="grid content-start gap-3.5 px-[18px] py-7 min-[801px]:px-10">
                <p className="justify-self-end rounded-xl bg-mist px-4 py-2.5 text-ink">
                  What should a new designer read first?
                </p>
                <div className="rounded-lg border border-line px-3.5 py-2 text-[0.9rem] text-gray">
                  Searched the knowledge base · 2 sources cited
                </div>
                <p className="text-ink">
                  Start with the onboarding guide, then the design system
                  overview.{' '}
                  <span className="inline-block rounded bg-ink px-1.5 text-[0.8rem] text-paper">
                    1
                  </span>{' '}
                  <span className="inline-block rounded bg-ink px-1.5 text-[0.8rem] text-paper">
                    2
                  </span>
                </p>
                <div className="flex items-center justify-between gap-4 rounded-lg border-2 border-amber bg-mist/40 px-3.5 py-2.5">
                  <span>Send both to the new hire with Gmail</span>
                  <strong className="text-ink">Needs approval</strong>
                </div>
              </div>
            </div>
          </div>

          <span className="mt-3 block text-center text-[0.85rem] text-gray">
            Illustrative interface with sample content
          </span>
        </div>
      </div>
    </section>
  );
};

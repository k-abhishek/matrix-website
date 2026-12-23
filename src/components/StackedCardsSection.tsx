import React from "react";

export const StackedCardsSection: React.FC = () => {
  return (
    <div className="stack relative">
      {/* Card 1: Agent Builder */}
      <div
        id="build"
        className="card relative z-10 flex items-center overflow-hidden bg-paper min-[801px]:min-h-screen"
      >
        <section className="mx-auto grid w-[min(1180px,100%-40px)] grid-cols-1 items-center gap-9 py-[clamp(72px,10vw,150px)] min-[801px]:grid-cols-2 min-[801px]:gap-16">
          <div>
            <h2 className="mb-5 text-[clamp(2rem,4.5vw,3.5rem)] text-ink">
              Build an agent for each job
            </h2>
            <p className="max-w-[58ch] text-gray">
              Choose a model, attach knowledge and skills, grant tools and set
              policies. Test in the playground, publish a version and roll back
              if you need to.
            </p>
          </div>
          <div>
            <div className="overflow-hidden rounded-[14px] border border-line bg-paper text-left text-[0.95rem] text-ink shadow-[0_30px_70px_-30px_rgba(0,0,0,0.4)]">
              <div className="border-b border-line px-[18px] py-3 font-semibold">
                Agent builder: Onboarding helper
              </div>
              <div className="grid gap-3.5 p-[22px]">
                <div className="flex items-center justify-between gap-4 rounded-lg border border-line px-3.5 py-2.5">
                  <span>Model</span>
                  <strong>Claude</strong>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-lg border border-line px-3.5 py-2.5">
                  <span>Knowledge</span>
                  <strong>Team handbook</strong>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-lg border border-line px-3.5 py-2.5">
                  <span>Drive: search files</span>
                  <strong>Allowed</strong>
                </div>
                <div className="flex items-center justify-between gap-4 rounded-lg border-2 border-amber px-3.5 py-2.5">
                  <span>Gmail: send message</span>
                  <strong>Ask first</strong>
                </div>
              </div>
            </div>
            <span className="mt-3 block text-[0.85rem] text-gray">
              Illustrative interface with sample content
            </span>
          </div>
        </section>
      </div>

      {/* Card 2: Traceable Knowledge & Search */}
      <div
        id="know"
        className="card relative z-20 flex items-center overflow-hidden bg-mist min-[801px]:min-h-screen"
      >
        <section className="mx-auto grid w-[min(1180px,100%-40px)] grid-cols-1 items-center gap-9 py-[clamp(72px,10vw,150px)] min-[801px]:grid-cols-2 min-[801px]:gap-16">
          <div className="order-2 min-[801px]:order-1">
            <div className="overflow-hidden rounded-[14px] border border-line bg-paper text-left text-[0.95rem] text-ink shadow-[0_30px_70px_-30px_rgba(0,0,0,0.4)]">
              <div className="border-b border-line px-[18px] py-3 font-semibold">
                Search: parental leave
              </div>
              <div className="grid gap-3.5 p-[22px]">
                <div className="rounded-lg border border-line px-3.5 py-2.5">
                  <strong>Leave policy</strong>
                  <p className="mt-0.5 text-ink">
                    How to request parental leave and who to tell.
                  </p>
                </div>
                <div className="rounded-lg border border-line px-3.5 py-2.5">
                  <strong>Team handbook</strong>
                  <p className="mt-0.5 text-ink">
                    Planning handover before time away.
                  </p>
                </div>
                <div className="rounded-lg border border-line px-3.5 py-2.5">
                  <strong>People team FAQ</strong>
                  <p className="mt-0.5 text-ink">
                    Common questions about returning to work.
                  </p>
                </div>
              </div>
            </div>
            <span className="mt-3 block text-[0.85rem] text-gray">
              Illustrative interface with sample content
            </span>
          </div>
          <div className="order-1 min-[801px]:order-2">
            <h2 className="mb-5 text-[clamp(2rem,4.5vw,3.5rem)] text-ink">
              Answers you can trace
            </h2>
            <p className="max-w-[58ch] text-gray">
              Crawl your websites and upload PDF or Word files. Search by
              meaning, and follow citations back to the indexed text.
            </p>
          </div>
        </section>
      </div>

      {/* Card 3: Admin Controls */}
      <div
        id="control"
        className="card relative z-30 flex items-center overflow-hidden bg-dark-surface text-dark-ink min-[801px]:min-h-screen"
      >
        <section className="mx-auto w-[min(1180px,100%-40px)] py-[clamp(72px,10vw,150px)]">
          <h2 className="mb-5 text-[clamp(2rem,4.5vw,3.5rem)] text-dark-ink">
            Your admins stay in control
          </h2>
          <div className="mt-14 grid grid-cols-1 gap-9 min-[801px]:grid-cols-3 min-[801px]:gap-10">
            <div className="border-t border-dark-rule pt-5">
              <h3 className="mb-2 text-[1.35rem] text-dark-ink">
                Guardrails and approvals
              </h3>
              <p className="max-w-[58ch] text-dark-subtle">
                Set workspace guardrail modes and agent policies, review pending
                tool approvals and monitor security events.
              </p>
            </div>
            <div className="border-t border-dark-rule pt-5">
              <h3 className="mb-2 text-[1.35rem] text-dark-ink">
                Memory you can review
              </h3>
              <p className="max-w-[58ch] text-dark-subtle">
                People approve facts imported from other assistants before they
                are saved, and manage their own privacy settings.
              </p>
            </div>
            <div className="border-t border-dark-rule pt-5">
              <h3 className="mb-2 text-[1.35rem] text-dark-ink">
                Your organisation, mapped
              </h3>
              <p className="max-w-[58ch] text-dark-subtle">
                Browse the people directory and org chart. Provision users with
                SCIM.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

import React, { useState } from "react";

interface ApprovalFlowSectionProps {
  progress: number;
}

export const ApprovalFlowSection: React.FC<ApprovalFlowSectionProps> = ({
  progress,
}) => {
  const [approved, setApproved] = useState(false);

  const effectiveProgress = approved ? 1 : progress;
  const activeStep = Math.min(3, Math.floor(effectiveProgress * 4));
  const railScale = Math.min(1, (effectiveProgress * 4) / 3);

  return (
    <div id="flow" className=" bg-paper">
      <section className="mx-auto grid w-[min(1180px,100%-40px)] grid-cols-1 items-center gap-9 py-[clamp(72px,10vw,150px)] min-[801px]:grid-cols-2 min-[801px]:gap-16">
        <div>
          <h2 className="mb-5 text-[clamp(2rem,4.5vw,3.5rem)] text-ink">
            Watch an agent stop and check with you
          </h2>
          <p className="max-w-[58ch] text-gray">
            It finds the source, cites it and picks a tool. Then it waits for
            your decision before sending anything.
          </p>
        </div>

        <div
          id="panel"
          className={`rounded-[14px] bg-mist p-5 min-[801px]:p-7 ${
            approved ? "done" : ""
          }`}
        >
          <p className="mb-5 font-semibold text-ink">
            “Send the onboarding guide to the new design hire.”
          </p>

          <ol className="flow-list relative list-none p-0">
            <span
              id="rail"
              aria-hidden="true"
              style={{ transform: `scaleY(${railScale})` }}
            />
            <li
              className={`flow-step relative pb-[22px] pl-[34px] transition-opacity duration-200 ${
                activeStep < 0 ? "opacity-20" : ""
              }`}
            >
              Searches the knowledge base
              <small className="block text-[0.9rem] text-gray">
                Finds the onboarding guide
              </small>
            </li>
            <li
              className={`flow-step relative pb-[22px] pl-[34px] transition-opacity duration-200 ${
                activeStep < 1 ? "opacity-20" : ""
              }`}
            >
              Cites the source
              <small className="block text-[0.9rem] text-gray">
                Onboarding guide, section 2 [1]
              </small>
            </li>
            <li
              className={`flow-step relative pb-[22px] pl-[34px] transition-opacity duration-200 ${
                activeStep < 2 ? "opacity-20" : ""
              }`}
            >
              Chooses a tool
              <small className="block text-[0.9rem] text-gray">
                Gmail: send message
              </small>
            </li>
            <li
              className={`flow-step gate relative pb-[22px] pl-[34px] transition-opacity duration-200 ${
                activeStep < 3 ? "opacity-20" : ""
              }`}
            >
              Approval required
              <div
                aria-live="polite"
                className={`mt-2 rounded-lg border-2 bg-paper p-3.5 ${
                  approved ? "border-line" : "border-amber"
                }`}
              >
                Send this email?
                <br />
                {!approved ? (
                  <button
                    type="button"
                    id="approve"
                    disabled={activeStep < 3}
                    onClick={() => setApproved(true)}
                    className="mt-2.5 inline-block cursor-pointer rounded-md border-2 border-ink bg-ink px-[22px] py-[11px] font-sans text-base font-semibold text-paper transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Approve
                  </button>
                ) : (
                  <span className="mt-1.5 block font-semibold text-ink">
                    Approved. Email sent in this example.
                  </span>
                )}
              </div>
            </li>
          </ol>

          <small className="block text-[0.9rem] text-gray">
            Illustration only. No email is sent.
          </small>
        </div>
      </section>
    </div>
  );
};

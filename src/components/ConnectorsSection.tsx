import React from 'react';

const connectors = [
  'Google Workspace',
  'Slack',
  'GitHub',
  'Notion',
  'ClickUp',
  'MCP servers',
  'Custom REST APIs',
];

export const ConnectorsSection: React.FC = () => {
  return (
    <section
      id="connect"
      className="mx-auto w-[min(1180px,100%-40px)] py-[clamp(72px,10vw,150px)]"
    >
      <h2 className="mb-5 text-[clamp(2rem,4.5vw,3.5rem)] text-ink">
        Connect the tools your team already uses
      </h2>
      <p className="max-w-[58ch] text-gray">
        Use built-in connectors, any remote MCP server or your own REST API.
      </p>
      <ul className="mt-10 grid list-none grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-px border border-line bg-line p-0 font-display text-[1.7rem] font-semibold leading-[1.35]">
        {connectors.map((name, idx) => (
          <li
            key={name}
            className={`bg-paper px-6 py-[30px] text-ink ${
              idx === connectors.length - 1 ? 'min-[801px]:col-span-2' : ''
            }`}
          >
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
};

import React, { useMemo, useState } from "react";

interface TreeItem {
  id: string;
  label: string;
  kind?: string;
  detail?: string;
  children?: TreeItem[];
}

const ORG_KNOWLEDGE_DATA: TreeItem = {
  id: "matrix",
  label: "Matrix",
  kind: "Core Knowledge Graph",
  detail:
    "Central grounded RAG and MCP orchestration engine connecting every organizational knowledge source.",
  children: [
    {
      id: "crawlers",
      label: "crawlers",
      kind: "Qdrant Vector Index",
      detail:
        "Sitemap and recursive web crawlers extracting clean content via Cheerio.",
      children: [
        {
          id: "crawlers-docs",
          label: "docs",
          kind: "XML Sitemap",
          detail: "Developer and product documentation.",
          children: [
            {
              id: "docs-api",
              label: "APIReference",
              kind: "Sitemap",
              detail: "REST & SSE endpoint docs.",
            },
            {
              id: "docs-sdk",
              label: "SDKGuides",
              kind: "Sitemap",
              detail: "Client integration walkthroughs.",
            },
            {
              id: "docs-cli",
              label: "CLIManual",
              kind: "Sitemap",
              detail: "Command reference and flags.",
            },
            {
              id: "docs-arch",
              label: "Architecture",
              kind: "Sitemap",
              detail: "System design & data flow.",
            },
            {
              id: "docs-changelog",
              label: "Changelog",
              kind: "Sitemap",
              detail: "Versioned release notes.",
            },
          ],
        },
        {
          id: "crawlers-help",
          label: "helpcenter",
          kind: "Recursive Crawler",
          detail: "Customer-facing help articles and troubleshooting.",
          children: [
            {
              id: "help-faq",
              label: "BillingFAQ",
              kind: "Crawler",
              detail: "Plans, invoices, and seats.",
            },
            {
              id: "help-sso",
              label: "SSOSetup",
              kind: "Crawler",
              detail: "SAML and OIDC setup guides.",
            },
            {
              id: "help-trouble",
              label: "Troubleshooting",
              kind: "Crawler",
              detail: "Common error resolutions.",
            },
            {
              id: "help-limits",
              label: "RateLimits",
              kind: "Crawler",
              detail: "Quotas and throughput rules.",
            },
          ],
        },
      ],
    },
    {
      id: "documents",
      label: "documents",
      kind: "File Ingestion",
      detail:
        "Uploaded PDF and DOCX files parsed, chunked, and embedded into Qdrant.",
      children: [
        {
          id: "docs-people",
          label: "onboarding",
          kind: "PDF & DOCX",
          detail: "New-hire guides and company policies.",
          children: [
            {
              id: "onboarding-pdf",
              label: "OnboardingGuide.pdf",
              kind: "PDF Ingestion",
              detail: "New hire setup checklist and first-week milestones.",
            },
            {
              id: "handbook-pdf",
              label: "TeamHandbook.pdf",
              kind: "PDF Ingestion",
              detail: "Culture, rituals, and working norms.",
            },
            {
              id: "leave-docx",
              label: "ParentalLeave.docx",
              kind: "DOCX Ingestion",
              detail: "Leave eligibility and handover process.",
            },
            {
              id: "benefits-pdf",
              label: "BenefitsOverview.pdf",
              kind: "PDF Ingestion",
              detail: "Health, stipends, and perks.",
            },
          ],
        },
        {
          id: "docs-rfcs",
          label: "specs",
          kind: "PDF & DOCX",
          detail: "Engineering RFCs and product specs.",
          children: [
            {
              id: "rfc-rag",
              label: "RAGChunkingRFC.pdf",
              kind: "PDF Ingestion",
              detail: "Token-bounded chunking strategy.",
            },
            {
              id: "rfc-mcp",
              label: "MCPTransportSpec.pdf",
              kind: "PDF Ingestion",
              detail: "Streamable HTTP transport design.",
            },
            {
              id: "rfc-guard",
              label: "GuardrailPolicy.docx",
              kind: "DOCX Ingestion",
              detail: "Approval thresholds for tool calls.",
            },
            {
              id: "rfc-brand",
              label: "DesignSystem.pdf",
              kind: "PDF Ingestion",
              detail: "Typography, color tokens, and layout.",
            },
          ],
        },
      ],
    },
    {
      id: "workspace",
      label: "workspace",
      kind: "Native & MCP Connectors",
      detail:
        "Live workplace tools connected via OAuth 2.0 and Streamable HTTP.",
      children: [
        {
          id: "ws-google",
          label: "google",
          kind: "Google Workspace",
          detail: "Gmail, Calendar, Drive, Docs, Sheets, and Slides.",
          children: [
            {
              id: "g-gmail",
              label: "GmailThreads",
              kind: "Approval-Gated",
              detail: "Read, draft, and send approved emails.",
            },
            {
              id: "g-drive",
              label: "DriveFiles",
              kind: "Native OAuth",
              detail: "Search shared drives and folders.",
            },
            {
              id: "g-docs",
              label: "GoogleDocs",
              kind: "Native OAuth",
              detail: "Read and summarize live documents.",
            },
            {
              id: "g-sheets",
              label: "Spreadsheets",
              kind: "Native OAuth",
              detail: "Query structured tabular data.",
            },
            {
              id: "g-cal",
              label: "CalendarEvents",
              kind: "Native OAuth",
              detail: "Check schedules and availability.",
            },
          ],
        },
        {
          id: "ws-collab",
          label: "collab",
          kind: "Messaging & Wikis",
          detail: "Team chat and structured knowledge bases.",
          children: [
            {
              id: "c-slack-eng",
              label: "Slack#eng-search",
              kind: "Slack MCP",
              detail: "Transient search across engineering threads.",
            },
            {
              id: "c-slack-ops",
              label: "Slack#release-ops",
              kind: "Slack MCP",
              detail: "Deployment alerts and incident notes.",
            },
            {
              id: "c-notion-wiki",
              label: "NotionWiki",
              kind: "Native Connector",
              detail: "Company wiki pages and databases.",
            },
            {
              id: "c-notion-notes",
              label: "MeetingNotes",
              kind: "Native Connector",
              detail: "Weekly sync decisions and action items.",
            },
          ],
        },
      ],
    },
    {
      id: "engineering",
      label: "engineering",
      kind: "Developer Tools",
      detail: "Code repositories, issue trackers, and custom internal APIs.",
      children: [
        {
          id: "eng-code",
          label: "repos",
          kind: "GitHub",
          detail: "Repositories, issues, and pull requests.",
          children: [
            {
              id: "gh-issues",
              label: "GitHubIssues",
              kind: "Native Connector",
              detail: "Inspect and triage open bugs.",
            },
            {
              id: "gh-prs",
              label: "PullRequests",
              kind: "Native Connector",
              detail: "Review recent code changes.",
            },
            {
              id: "gh-readme",
              label: "RepoReadmes",
              kind: "Native Connector",
              detail: "Service setup and runbooks.",
            },
            {
              id: "cu-tasks",
              label: "ClickUpSprints",
              kind: "Native Connector",
              detail: "Sprint backlogs and task status.",
            },
          ],
        },
        {
          id: "eng-ext",
          label: "endpoints",
          kind: "MCP & REST",
          detail: "Remote MCP servers and custom REST integrations.",
          children: [
            {
              id: "mcp-stream",
              label: "StreamableMCP",
              kind: "MCP Server",
              detail: "Auto-discovered tools and prompts.",
            },
            {
              id: "mcp-sse",
              label: "LegacySSEMCP",
              kind: "MCP Server",
              detail: "SSE-based remote tool servers.",
            },
            {
              id: "rest-crm",
              label: "CustomRESTAPI",
              kind: "REST Connector",
              detail: "Schema-validated internal endpoints.",
            },
            {
              id: "rest-erp",
              label: "WebhookEvents",
              kind: "REST Connector",
              detail: "Custom header authenticated APIs.",
            },
          ],
        },
      ],
    },
    {
      id: "organisation",
      label: "organisation",
      kind: "Directory & Governance",
      detail:
        "Team hierarchy, SCIM provisioning, guardrails, and personal memory.",
      children: [
        {
          id: "org-people",
          label: "directory",
          kind: "People & Org",
          detail: "Identity-aware team directory and org chart.",
          children: [
            {
              id: "dir-profiles",
              label: "PeopleProfiles",
              kind: "Directory",
              detail: "Roles, titles, and locations.",
            },
            {
              id: "dir-chart",
              label: "OrgHierarchy",
              kind: "d3-org-chart",
              detail: "Reporting lines and departments.",
            },
            {
              id: "dir-scim",
              label: "SCIMv2Sync",
              kind: "Provisioning",
              detail: "Automated identity provisioning.",
            },
            {
              id: "dir-groups",
              label: "TeamGroups",
              kind: "Directory",
              detail: "Workspace access groups.",
            },
          ],
        },
        {
          id: "org-safety",
          label: "governance",
          kind: "Security & Memory",
          detail: "Guardrail policies, approval queues, and memory.",
          children: [
            {
              id: "gov-guard",
              label: "GuardrailRules",
              kind: "Org Admin",
              detail: "Workspace detection & safety modes.",
            },
            {
              id: "gov-approve",
              label: "ApprovalQueue",
              kind: "Human-in-Loop",
              detail: "Pending high-risk tool executions.",
            },
            {
              id: "gov-events",
              label: "SecurityEvents",
              kind: "Audit Log",
              detail: "Policy triggers and execution logs.",
            },
            {
              id: "gov-memory",
              label: "PersonalMemory",
              kind: "Mongo + Qdrant",
              detail: "User-approved assistant facts.",
            },
          ],
        },
      ],
    },
  ],
};

interface LayoutNode {
  id: string;
  label: string;
  kind?: string;
  detail?: string;
  depth: number;
  angle: number;
  radius: number;
  parentId: string | null;
  branchId: string;
  hasChildren: boolean;
}

interface LayoutLink {
  source: LayoutNode;
  target: LayoutNode;
}

function radialPoint(angle: number, radius: number): [number, number] {
  const a = angle - Math.PI / 2;
  return [radius * Math.cos(a), radius * Math.sin(a)];
}

/**
 * Exact d3.linkRadial() cubic Bezier curve.
 */
function linkRadialPath(s: LayoutNode, t: LayoutNode): string {
  const [sx, sy] = radialPoint(s.angle, s.radius);
  const [tx, ty] = radialPoint(t.angle, t.radius);
  const mr = (s.radius + t.radius) / 2;
  const [c1x, c1y] = radialPoint(s.angle, mr);
  const [c2x, c2y] = radialPoint(t.angle, mr);
  return `M${sx},${sy}C${c1x},${c1y} ${c2x},${c2y} ${tx},${ty}`;
}

export const KnowledgeTreeSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>("onboarding-pdf");
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const { nodes, links, nodeMap } = useMemo(() => {
    const allNodes: LayoutNode[] = [];
    const allLinks: LayoutLink[] = [];
    const map = new Map<string, LayoutNode>();

    const maxRadius = 268;
    const depthRadii = [0, 108, 195, maxRadius];

    // Weight leaves with small gaps between top-level branches for clean D3 fan separation
    function countUnits(item: TreeItem, depth: number): number {
      const isCollapsed = Boolean(collapsed[item.id]);
      if (!item.children || item.children.length === 0 || isCollapsed) {
        return 1;
      }
      const sum = item.children.reduce(
        (acc, c) => acc + countUnits(c, depth + 1),
        0,
      );
      return depth === 1 ? sum + 0.6 : sum;
    }

    const totalUnits =
      ORG_KNOWLEDGE_DATA.children?.reduce(
        (acc, c) => acc + countUnits(c, 1),
        0,
      ) ?? 1;

    let cursor = 0;

    function traverse(
      item: TreeItem,
      depth: number,
      branchId: string,
    ): LayoutNode {
      const isCollapsed = Boolean(collapsed[item.id]);
      const visibleChildren =
        !isCollapsed && item.children && item.children.length > 0
          ? item.children
          : [];

      const myBranchId = depth === 1 ? item.id : branchId;
      let angle = 0;

      if (visibleChildren.length === 0) {
        angle = ((cursor + 0.5) / totalUnits) * Math.PI * 2;
        cursor += 1;
      } else {
        if (depth === 1) cursor += 0.3;
        const childNodes = visibleChildren.map((child) =>
          traverse(child, depth + 1, myBranchId),
        );
        if (depth === 1) cursor += 0.3;

        angle =
          childNodes.reduce((sum, c) => sum + c.angle, 0) / childNodes.length;

        const node: LayoutNode = {
          id: item.id,
          label: item.label,
          kind: item.kind,
          detail: item.detail,
          depth,
          angle,
          radius: depthRadii[depth] ?? maxRadius,
          parentId: null,
          branchId: myBranchId,
          hasChildren: Boolean(item.children && item.children.length > 0),
        };

        childNodes.forEach((c) => {
          c.parentId = node.id;
          allLinks.push({ source: node, target: c });
        });

        allNodes.push(node);
        map.set(node.id, node);
        return node;
      }

      // Snap all leaf nodes to the uniform outer ring just like D3 cluster/radial tidy tree
      const node: LayoutNode = {
        id: item.id,
        label: item.label,
        kind: item.kind,
        detail: item.detail,
        depth,
        angle,
        radius: depth === 0 ? 0 : maxRadius,
        parentId: null,
        branchId: myBranchId,
        hasChildren: Boolean(item.children && item.children.length > 0),
      };

      allNodes.push(node);
      map.set(node.id, node);
      return node;
    }

    traverse(ORG_KNOWLEDGE_DATA, 0, "matrix");

    return { nodes: allNodes, links: allLinks, nodeMap: map };
  }, [collapsed]);

  const activePathIds = useMemo(() => {
    const set = new Set<string>();
    let cur = nodeMap.get(selectedId);
    while (cur) {
      set.add(cur.id);
      cur = cur.parentId ? nodeMap.get(cur.parentId) : undefined;
    }
    return set;
  }, [selectedId, nodeMap]);

  const activeNode = nodeMap.get(selectedId) ?? nodeMap.get("matrix");

  const handleNodeClick = (node: LayoutNode) => {
    setSelectedId(node.id);
    if ((node.depth === 1 || node.depth === 2) && node.hasChildren) {
      setCollapsed((prev) => ({ ...prev, [node.id]: !prev[node.id] }));
    }
  };

  return (
    <section
      id="knowledge"
      className="flex min-h-screen items-center bg-paper py-16"
    >
      <div className="mx-auto grid w-[min(1360px,100%-40px)] grid-cols-1 items-center gap-8 min-[900px]:grid-cols-[0.55fr_1.45fr]">
        {/* Left Column: Heading, Copy & Inspector Below Text */}
        <div className="space-y-8">
          <div>
            <h2 className="mb-5 text-[clamp(2rem,4.5vw,3.5rem)] text-ink">
              Knowledge, connected around Matrix
            </h2>
            <p className="max-w-[58ch] text-gray">
              Every crawler, document, workspace tool, and team directory feeds
              into one grounded graph. Click any node to trace its path back to
              Matrix.
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-[14px] border border-line bg-paper p-6">
              <div className="text-[0.8rem] font-semibold uppercase tracking-wider text-gray">
                {activeNode?.kind || "Knowledge Node"}
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                {activeNode?.label}
              </h3>
              <p className="mt-2 text-sm text-gray">
                {activeNode?.detail ||
                  "Select any node in the radial tree to inspect how it connects to Matrix."}
              </p>
              {activeNode && activeNode.depth > 0 && (
                <div className="mt-4 inline-block rounded-md border border-amber bg-mist px-3 py-1 text-xs font-semibold text-ink">
                  Path: Matrix →{" "}
                  {Array.from(activePathIds)
                    .reverse()
                    .slice(1)
                    .map((id) => nodeMap.get(id)?.label)
                    .filter(Boolean)
                    .join(" → ")}
                </div>
              )}
            </div>

            <div className="rounded-[14px] border border-line bg-paper p-5">
              <div className="mb-3 text-xs font-semibold text-gray">
                Toggle branches (or click inner nodes)
              </div>
              <div className="flex flex-wrap gap-2">
                {ORG_KNOWLEDGE_DATA.children?.map((branch) => {
                  const isCollapsed = Boolean(collapsed[branch.id]);
                  const isActive = activePathIds.has(branch.id);
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      onClick={() => {
                        setCollapsed((prev) => ({
                          ...prev,
                          [branch.id]: !prev[branch.id],
                        }));
                        setSelectedId(branch.id);
                      }}
                      className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                        isActive
                          ? "border-ink bg-ink text-paper"
                          : "border-line bg-mist text-ink hover:border-ink"
                      }`}
                    >
                      {branch.label} {isCollapsed ? "+" : "−"}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Neat D3 Flare-style Radial Tidy Tree */}
        <div className="relative overflow-hidden p-0">
          <svg
            viewBox="-410 -410 820 820"
            className="mx-auto h-auto max-h-[86vh] w-full max-w-[880px] select-none font-sans"
            role="img"
            aria-label="Interactive D3-style radial tidy tree with Matrix at the center and organizational knowledge sources around it"
          >
            {/* Radial S-Curve Links */}
            <g fill="none">
              {links.map(({ source, target }) => {
                const onPath =
                  activePathIds.has(source.id) && activePathIds.has(target.id);
                return (
                  <path
                    key={`${source.id}-${target.id}`}
                    d={linkRadialPath(source, target)}
                    stroke={onPath ? "var(--amber)" : "var(--gray)"}
                    strokeOpacity={onPath ? 1 : 0.45}
                    strokeWidth={onPath ? 1.8 : 1}
                    className="transition-colors duration-150"
                  />
                );
              })}
            </g>

            {/* Radial Nodes + Rotated Labels */}
            <g>
              {nodes.map((node) => {
                const isRoot = node.depth === 0;
                const isSelected = node.id === selectedId;
                const onPath = activePathIds.has(node.id);
                const deg = (node.angle * 180) / Math.PI - 90;
                const isLeftHalf = node.angle >= Math.PI;
                const labelSide = isLeftHalf === !node.hasChildren ? -1 : 1;

                return (
                  <g
                    key={node.id}
                    transform={
                      isRoot
                        ? "translate(0,0)"
                        : `rotate(${deg}) translate(${node.radius},0)`
                    }
                    onClick={() => handleNodeClick(node)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleNodeClick(node);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.label}${node.kind ? ` (${node.kind})` : ""}`}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle
                      r={isRoot ? 3.5 : isSelected ? 4.5 : 2.6}
                      fill={
                        isSelected
                          ? "var(--amber)"
                          : node.hasChildren
                            ? "var(--ink)"
                            : "var(--gray)"
                      }
                    />

                    {isRoot ? (
                      <text
                        x={0}
                        y={-12}
                        textAnchor="middle"
                        fill="var(--ink)"
                        fontSize="14"
                        fontWeight="600"
                        fontFamily='"Bricolage Grotesque", system-ui, sans-serif'
                        stroke="var(--paper)"
                        strokeWidth="4"
                        paintOrder="stroke"
                        strokeLinejoin="round"
                      >
                        Matrix
                      </text>
                    ) : (
                      <text
                        dy="0.31em"
                        x={labelSide * 7}
                        textAnchor={labelSide === 1 ? "start" : "end"}
                        transform={isLeftHalf ? "rotate(180)" : undefined}
                        fill={onPath ? "var(--ink)" : "var(--gray)"}
                        fontSize={node.depth <= 2 ? "12" : "11.5"}
                        fontWeight={onPath ? "600" : "400"}
                        stroke="var(--paper)"
                        strokeWidth="4"
                        paintOrder="stroke"
                        strokeLinejoin="round"
                      >
                        {node.label}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
};

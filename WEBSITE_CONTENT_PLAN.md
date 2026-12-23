# Matrix — Website Content & Marketing Strategy Plan

## 1. Product Positioning
**Matrix** is an enterprise-ready **AI Workspace & Agentic RAG Platform** that unifies conversational AI, custom agent building, live web crawling, semantic vector search, and Model Context Protocol (MCP) integrations into a single, observable workspace.

## 2. Target Audience
- **Engineering & AI Platform Teams** who want a decoupled, multi-model AI workspace (Gemini, OpenAI, Anthropic, Groq, Ollama) with Qdrant vector search and MCP extensibility.
- **Operations & Knowledge Teams** who need grounded answers across internal docs, live websites, Slack, Google Workspace, Notion, GitHub, and ClickUp.
- **Organization Admins & Security Leads** who require human-in-the-loop tool approvals, workspace guardrails, SCIM provisioning, and org-scoped access controls.

## 3. Core Value Proposition
Bring your knowledge, tools, and AI models together—with transparent reasoning, live source citations, and human-approved tool execution.

## 4. Main Differentiators
1. **Grounded & Observable by Default:** Real-time SSE streaming with visible tool-call execution and inline citation badges linked to indexed Qdrant chunks.
2. **Native MCP + SaaS Connectors:** Connect official Slack MCP (transient data mode), Google Workspace, GitHub, Notion, ClickUp, custom REST APIs, or any remote Streamable HTTP MCP server.
3. **Full Agent Lifecycle Studio:** Build, version, validate, publish, rollback, and test custom agents in an integrated Playground—complete with knowledge bases, skills, memory, and execution policies.
4. **Built-in Governance & Org Context:** Workspace guardrails, pending tool approval queues, SCIM v2 provisioning, and an interactive `d3-org-chart` People Directory.

## 5. Hero Section
- **Headline:** `The AI workspace where agents, knowledge, and tools connect.`
- **Description:** `Matrix unifies multi-model RAG chat, custom agent building, recursive web crawling, and Model Context Protocol (MCP) integrations—with live citations and human-in-the-loop guardrails.`
- **Primary CTA:** `Get Started` (routes to `/login` on the Matrix app)
- **Secondary CTA:** `Sign In` (routes to `/login` on the Matrix app)

## 6. Website Sections (Strictly Grounded in Implemented Features)
1. **Navigation:** Brand mark (Matrix SVG), anchor links (`Features`, `Agents & MCP`, `Security`, `FAQ`), `Sign In`, `Get Started`, plus Light/Dark theme toggle matching the Matrix app.
2. **Hero & Interactive Product Preview:** Headline, dual CTAs, and an interactive tabbed preview of the actual Matrix workspace (Conversational RAG Chat with citations, Agent Builder, and Knowledge Crawler telemetry).
3. **Core Platform Capabilities (Bento Grid):**
   - Grounded RAG Chat (SSE streaming, Markdown/KaTeX/Mermaid, citations)
   - Custom Agent Builder & Playground (versioning, validation, rollback)
   - Knowledge Base & Sitemap Web Crawler (Cheerio + Qdrant + PDF/DOCX)
   - Semantic Vector Search (cosine similarity filtering & source attribution)
4. **AI Capabilities & Multi-Model Routing:** Showcases `ModelFactoryService` support for Google Gemini, OpenAI, Anthropic, Groq, and local Ollama, plus Personal AI Memory & Persona controls.
5. **Integrations & MCP Ecosystem:** Showcases the 7 seeded connectors: Google Workspace, Slack (Official MCP), GitHub, Notion, ClickUp, Remote MCP Servers (Streamable HTTP / SSE), and Custom REST APIs.
6. **Security, Guardrails & Organization Directory:** Workspace guardrail policies, human-in-the-loop tool approvals, Clerk multi-tenant auth & SSO, SCIM v2 provisioning, and the interactive People Directory & Org Chart.
7. **Use Cases:** Engineering Knowledge Hub, Cross-Tool Operations Assistant, Governed Enterprise AI.
8. **FAQ:** Grounded answers covering supported LLM providers, MCP/OAuth security, web crawler & document formats, human-in-the-loop approvals, and self-hosted/decoupled deployment.
9. **Final CTA (Inspired by CTA.gallery):** High-contrast obsidian/indigo card container with subtle radial glow, value-driven headline, dual action buttons with animated arrow micro-interactions, and low-friction subtext (`Connect your workspace via Clerk SSO or email`).
10. **Footer:** Matrix branding, product navigation, integration links, and app sign-in links.

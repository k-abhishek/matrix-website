# Matrix — Feature Inventory

This document catalogs the actual implemented features discovered across the **AI-Matrix** frontend (`E:\personal_projects\AI-learning\AI-Matrix`) and **AI-Matrix-backend** (`E:\personal_projects\AI-learning\AI-Matrix-backend`). Features are classified strictly by what is implemented in code today.

---

## 1. Conversational AI & Grounded RAG Chat
- **Description:** Multi-turn conversational workspace with low-latency Server-Sent Events (SSE) token streaming, rich Markdown/KaTeX/Mermaid/code rendering, visible tool-call execution, and inline citation badges linked to indexed knowledge chunks.
- **Business Value:** Gives teams a single, transparent AI interface grounded in their own documents, websites, and connected SaaS tools—eliminating hallucinated answers without source attribution.
- **Frontend Implementation Status:** Implemented (`/`, `/chat`, `/chat/:chatId` in `HomePage.tsx`, `ChatPage.tsx`, `PromptInput.tsx`).
- **Backend Implementation Status:** Implemented (`/api/v1/chat` in `chatRoutes.ts`, `modules/chat`, `modules/runtime`, `ModelFactoryService`).
- **Relevant Source Files:**
  - Frontend: `src/pages/HomePage.tsx`, `src/pages/ChatPage.tsx`, `src/components/PromptInput.tsx`, `src/api/chat.ts`
  - Backend: `src/routes/chatRoutes.ts`, `src/services/modelFactory.service.ts`, `src/modules/runtime/agent-runtime.service.ts`
- **Relevant API Endpoints:** `/api/v1/chat`
- **Dependencies & Limitations:** Supports Google Gemini, OpenAI, Anthropic, Groq, and local Ollama depending on configured provider keys.
- **Availability Status:** **Fully Implemented**

## 2. Custom AI Agents, Builder & Playground
- **Description:** End-to-end agent authoring studio to create, duplicate, archive, and version custom AI agents. Supports selecting LLM providers, attaching knowledge bases and skills, granting connector/MCP tools, configuring memory and people-context, setting execution policies, validating, publishing, rolling back versions, and testing in an interactive playground.
- **Business Value:** Lets organizations build specialized, governed AI assistants tailored to specific departments or workflows without writing orchestration code.
- **Frontend Implementation Status:** Implemented (`/agents`, `/agents/new`, `/agents/:agentId`, `/agents/:agentId/playground`).
- **Backend Implementation Status:** Implemented (`/api/v1/agents` in `agentRoutes.ts`, `agentBindingRoutes.ts`, `modules/agents`).
- **Relevant Source Files:**
  - Frontend: `src/pages/AgentsPage.tsx`, `src/pages/AgentBuilderPage.tsx`, `src/pages/AgentPlaygroundPage.tsx`, `src/api/agent.ts`
  - Backend: `src/routes/agentRoutes.ts`, `src/routes/agentBindingRoutes.ts`, `src/modules/agents/`
- **Relevant API Endpoints:** `/api/v1/agents`
- **Dependencies & Limitations:** Requires at least one configured LLM provider in `ModelFactoryService`.
- **Availability Status:** **Fully Implemented**

## 3. Knowledge Base & Recursive Web Crawler
- **Description:** Sitemap-driven and recursive web crawler with Cheerio content extraction, allowed-host and include/exclude regex filters, live crawl run telemetry (`CrawlRun`, `CrawledPage`, `CrawledChunk`), token chunking, vector embeddings in Qdrant, and document ingestion (PDF/DOCX via `pdf-parse` and `mammoth`).
- **Business Value:** Keeps organizational AI grounded in up-to-date documentation, help centers, and internal files with full visibility into crawl progress and storage usage.
- **Frontend Implementation Status:** Implemented (`/knowledge-base`, `/knowledge-base/kb/:kbId`, `/knowledge-base/:crawlerId`).
- **Backend Implementation Status:** Implemented (`/api/v1/crawlers`, `/api/v1/crawl-runs`, `/api/v1/knowledge-bases`).
- **Relevant Source Files:**
  - Frontend: `src/pages/KnowledgeBasePage.tsx`, `src/pages/KnowledgeBaseDetailPage.tsx`, `src/pages/CrawlerDetailPage.tsx`, `src/api/knowledgeBase.ts`
  - Backend: `src/routes/crawlerRoutes.ts`, `src/routes/crawlRunRoutes.ts`, `src/routes/knowledgeRoutes.ts`, `src/services/crawl.service.ts`, `src/services/qdrant.service.ts`
- **Relevant API Endpoints:** `/api/v1/crawlers`, `/api/v1/crawl-runs`, `/api/v1/knowledge-bases`
- **Dependencies & Limitations:** Requires PostgreSQL and Qdrant vector database.
- **Availability Status:** **Fully Implemented**

## 4. Semantic Vector Search
- **Description:** Sub-second vector similarity search across indexed Qdrant collections and connected workspace sources, with cosine similarity threshold filtering, text previews, and canonical source attribution.
- **Business Value:** Enables employees to find exact answers across crawled websites, uploaded documents, and connected tools in one search bar.
- **Frontend Implementation Status:** Implemented (`/search`).
- **Backend Implementation Status:** Implemented (`/api/v1/search` in `searchRoutes.ts`, `modules/search/search.service.ts`, `connector-search.service.ts`).
- **Relevant Source Files:**
  - Frontend: `src/pages/SearchPage.tsx`, `src/api/search.ts`
  - Backend: `src/routes/searchRoutes.ts`, `src/modules/search/search.service.ts`, `src/modules/search/connector-search.service.ts`
- **Relevant API Endpoints:** `/api/v1/search`
- **Dependencies & Limitations:** Requires Qdrant and active embedding service.
- **Availability Status:** **Fully Implemented**

## 5. Unified Connector Platform & MCP Marketplace
- **Description:** Built-in connector catalog and Model Context Protocol (MCP) client supporting Streamable HTTP and Legacy HTTP SSE transports, OAuth 2.0 Authorization Code, Bearer Tokens, API Keys, Basic Auth, and Custom Headers, with automated tool/resource/prompt discovery.
- **Business Value:** Connects Matrix agents directly to live workplace tools—including **Google Workspace** (Gmail, Calendar, Drive, Docs, Sheets, Slides), **Slack** (via official Slack MCP in transient data mode), **GitHub**, **Notion**, **ClickUp**, any **remote MCP Server**, and **Custom REST APIs**.
- **Frontend Implementation Status:** Implemented (`/connector`, `/connectors`).
- **Backend Implementation Status:** Implemented (`/api/v1/connectors`, `/api/v1/connections`, `/api/v1/mcp`, `/api/v1/oauth`).
- **Relevant Source Files:**
  - Frontend: `src/pages/ConnectorPage.tsx`, `src/api/connector.ts`
  - Backend: `src/modules/connectors/connector.registry.ts`, `src/modules/mcp/`, `src/routes/connectorRoutes.ts`, `src/routes/connectionRoutes.ts`, `src/routes/mcpRoutes.ts`, `src/routes/oauthRoutes.ts`
- **Relevant API Endpoints:** `/api/v1/connectors`, `/api/v1/connections`, `/api/v1/mcp`, `/api/v1/oauth`
- **Dependencies & Limitations:** OAuth 2.0 flows require provider client credentials configured in backend environment; Jira is mapped in `STABLE_UUID_MAP` but not seeded in `SYSTEM_CONNECTOR_SEEDS` (so only the 7 seeded connectors are advertised).
- **Availability Status:** **Fully Implemented**

## 6. Guardrails, Security & Human-in-the-Loop Approvals
- **Description:** Organization-admin security console to configure workspace guardrail modes, detection providers, agent-level execution policies, pending human-in-the-loop tool approvals (`APPROVAL_REQUIRED`), and security event monitoring.
- **Business Value:** Prevents unauthorized tool actions, enforces AI safety policies across the workspace, and gives admins auditability over high-risk agent operations.
- **Frontend Implementation Status:** Implemented (`/guardrails`, gated by `OrgAdminRoute`).
- **Backend Implementation Status:** Implemented (`/api/v1/guardrails`, `/api/v1/approvals`).
- **Relevant Source Files:**
  - Frontend: `src/pages/GuardrailsPage.tsx`, `src/components/guardrails/*`, `src/api/guardrails.ts`
  - Backend: `src/routes/guardrailsRoutes.ts`, `src/routes/approvalRoutes.ts`, `src/modules/guardrails/`, `src/modules/approvals/`
- **Relevant API Endpoints:** `/api/v1/guardrails`, `/api/v1/approvals`
- **Dependencies & Limitations:** Requires Clerk Organization admin role.
- **Availability Status:** **Fully Implemented**

## 7. People Directory, Org Chart & SCIM Provisioning
- **Description:** Interactive `d3-org-chart` team hierarchy visualizer, searchable and filterable People Directory (table/grid views, person detail drawer, profile pages), identity source syncs, and SCIM v2 provisioning.
- **Business Value:** Maps organizational structure directly into the AI workspace so teams can browse colleagues and agents can optionally leverage people-context with admin privacy controls.
- **Frontend Implementation Status:** Implemented (`/org`, `/people`, `/people/directory`, `/people/directory/:id`, `/settings/directory`).
- **Backend Implementation Status:** Implemented (`/api/v1/scim/v2`, `directoryRoutes.ts`, `modules/directory/`).
- **Relevant Source Files:**
  - Frontend: `src/pages/OrgPage.tsx`, `src/pages/PeopleDirectoryPage.tsx`, `src/pages/PersonProfilePage.tsx`, `src/features/people/*`, `src/api/directory.ts`
  - Backend: `src/routes/directoryRoutes.ts`, `src/routes/scimRoutes.ts`, `src/modules/directory/`
- **Relevant API Endpoints:** `/api/v1/scim/v2`, directory routes
- **Dependencies & Limitations:** Directory management and SCIM settings are restricted to Organization Admins.
- **Availability Status:** **Fully Implemented**

## 8. Personal AI Memory & Persona Controls
- **Description:** Personal memory management allowing users to import memories from other AI assistants, review and approve extracted facts before saving, and configure personal AI persona and privacy controls, synced across MongoDB and Qdrant.
- **Business Value:** Delivers personalized AI responses without vendor lock-in while keeping users in explicit control of what facts are stored.
- **Frontend Implementation Status:** Implemented (`/settings/memory`).
- **Backend Implementation Status:** Implemented (`/api/v1/memory`).
- **Relevant Source Files:**
  - Frontend: `src/pages/UserSettingsPage.tsx`, `src/components/settings/memory/*`, `src/api/memory.ts`
  - Backend: `src/routes/memoryPersonaRoutes.ts`, `src/modules/memory/`
- **Relevant API Endpoints:** `/api/v1/memory`
- **Dependencies & Limitations:** Requires MongoDB and Qdrant.
- **Availability Status:** **Fully Implemented**

## 9. Multi-Tenant Auth, Workspaces & Internationalization
- **Description:** Clerk-powered authentication (email/password sign-in, sign-up with email verification, and SSO callback), organization/workspace scoping, dark/light themes, and Lingui internationalization with automatic browser locale detection.
- **Business Value:** Enterprise-ready identity and multi-tenant isolation out of the box.
- **Frontend Implementation Status:** Implemented (`/login`, `/sso-callback`, `/settings/preferences`).
- **Backend Implementation Status:** Implemented (`@clerk/fastify` plugin in `src/app.ts`).
- **Relevant Source Files:**
  - Frontend: `src/pages/LoginPage.tsx`, `src/components/auth/LoginForm.tsx`, `src/pages/SSOCallbackPage.tsx`, `src/i18n/I18nProvider.tsx`
  - Backend: `src/app.ts`
- **Relevant API Endpoints:** Clerk Auth & `/login` / `/sso-callback`
- **Dependencies & Limitations:** Requires `VITE_CLERK_PUBLISHABLE_KEY` and backend Clerk keys.
- **Availability Status:** **Fully Implemented**

## 10. Skills & Workflow DAG Engine
- **Description:** Reusable agent skills and directed acyclic graph (DAG) workflow subgraphs attachable to agents inside the Agent Builder.
- **Frontend Implementation Status:** Partially implemented (attached to agents in `AgentBuilderPage.tsx` via `AgentSkillConfig.tsx`; no standalone `/skills` management page).
- **Backend Implementation Status:** Implemented (`/api/v1/skills`, `workflow-dag.service.ts`, `workflow-subgraph.builder.ts`).
- **Availability Status:** **Partially Implemented (Agent-scoped)**

## 11. Indian Legal Research Module
- **Description:** Specialized LangGraph legal research graph, hybrid retrieval, temporal analysis, jurisdiction reasoning, and citation validation.
- **Frontend Implementation Status:** Not exposed as a dedicated frontend page.
- **Backend Implementation Status:** Implemented (`src/modules/legal-research/`, `src/tools/indianLegalResearchTool.ts`).
- **Availability Status:** **Backend-Only (Omitted from public marketing claims)**

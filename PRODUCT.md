# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary visitor is a technical buyer: a CTO, VP of Engineering, or head of data or AI who is deciding whether to bring in an outside team. They come to judge competence. Can these people build what we need, and will it hold up in production? An executive often reads alongside them, so the page has to make sense to someone non-technical without being dumbed down for them.

## Product Purpose

GradientWorks is a Toronto consultancy that builds software and agentic AI systems for clients. The website's job is to get a qualified technical buyer to start a conversation (the primary action is "Book a call", which opens the contact form). Success is a well-scoped enquiry from someone with a real project, not a high volume of contacts.

## Positioning

The core claim is **agents grounded in ontologies**. GradientWorks builds agents and retrieval (RAG) systems on top of ontology-driven knowledge graphs, so answers stay precise and can be traced back to the client's own data. Senior software engineering sits underneath: the same team builds the conventional systems the agents run on. That makes the agents dependable rather than demos. The ontology and knowledge-graph method leads; general software work supports it.

## Operating Context

- Single-page marketing site at gradientworks.ca, hosted on Vercel through its GitHub integration.
- The contact form posts to `/api/contact`, a Vercel function that sends email through Resend.
- Contact: contact@gradientworks.ca, Toronto, ON.
- `public/customers/` holds private working pages for individual clients (for example, Rotherglen concepts and a storyboard). They are not public evidence and must not be linked or cited from the main site.

## Capabilities and Constraints

- Services offered, as listed today: custom software, web and mobile apps, cloud architecture and DevOps, APIs and integrations, AI agent development, ontology-driven RAG, ontology engineering, LLM integration and optimisation, and intelligent automation.
- Stack: React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion. Static build plus one serverless function.
- Company name is spelled exactly `GradientWorks`.

## Brand Commitments

- Voice: sentence case, short declarative sentences, no emoji. The primary call to action is "Book a call".
- The site currently runs on the Lemon Design System, vendored under `src/styles/lemon/`. CLAUDE.md records it as the binding visual authority.
- Earlier design rounds (`design/canvas.json`) set the principle of replacing claims with evidence. It still holds.

## Evidence on Hand

None that can be shown publicly. There are no named clients, case studies, testimonials, metrics or team bios cleared for the site. Future work must not invent any of these. Where proof would go, show how GradientWorks works (its method, example artifacts, how an engagement runs) instead of claiming results.

## Product Principles

1. **Show the mechanism, don't assert the result.** Without public proof, credibility comes from explaining precisely how ontology-grounded agents work and why they can be traced back to their sources.
2. **Write for the engineer, keep it legible for the exec.** Use real technical vocabulary, with one plain-language sentence for every concept.
3. **Ontology first, breadth second.** The knowledge-graph method is the headline. The broad software service list supports it and does not compete with it.
4. **Qualify, don't funnel.** Every path ends at a considered enquiry, never at a gimmick.

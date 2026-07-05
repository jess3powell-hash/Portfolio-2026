/* Case study content — Jessica Jones */
window.JP_CASES = [
  {
    shortTitle: "Paragon Design System",
    title: "Paragon Design System &amp; AI DesignOps",
    client: "MTN Group · Design System &amp; AI DesignOps",
    role: "Design System Lead &amp; DesignOps Manager",
    period: "Mar 2024 – Present",
    scale: "35 teams · 16 markets · 900+ components",
    cover: "portfolio images/MTN cover.png",
    problem: "MTN Group's product design was fragmented across all their markets and dozens of teams, this resulted in duplicated effort, inconsistent customer experiences, and slow delivery. There was no shared system, no governance, and no infrastructure to scale design decisions across the group. MTN Group needed a design system capable of serving, all of its markets, brands, languages, and product teams.",
    pullquote: "A system nobody uses is just a library gathering dust. Adoption is the real metric — and ensuring adoption of the system followed the path of least resistance.",
    did: [
      "Built Paragon's token architecture, component library, governance model, and contribution framework.",
      "Grew adoption from zero to 35 consuming teams with 1.58M+ component insertions and a 0.14% detachment rate.",
      "Led the Paragon 2.0 modernisation, informed by 1.0 usage data, building for AI best practice and developer-pipeline learnings.",
      "Instilled DesignOps infrastructure: adoption tracking, onboarding files, open-door designer sessions, and a shared memory workspace.",
      "Pioneered AI-assisted operations — restructured tokens for machine readability, integrated Figma MCP, and staffed an AI agent as a sprint team member.",
      "Built 8+ reusable AI skills automating component migration, variable rebinding, and documentation, saving ~24 hours in a single session."
    ],
    outcomes: [
      { count: 1.58, dec: 2, suffix: "M+", lab: "Component insertions in 12 months" },
      { count: 0.14, dec: 2, suffix: "%", lab: "Detachment rate" },
      { count: 35, lab: "Teams actively consuming the design system" },
      { count: 900, suffix: "+", lab: "Components across 16 markets" },
      { count: 24, prefix: "~", suffix: "hrs", lab: "Saved in a single automated session" },
      { count: 8, suffix: "+", lab: "Reusable AI workflows built" }
    ],
    tools: ["Figma", "Figma MCP", "AI Agents", "Design Tokens"],
    approach: "Structured library architecture for deterministic navigation. Flat dependency graph. Figma MCP integration for programmatic read/write. AI-assisted audits at scale. Component slot architecture.",
    pullquote2: "AI integration is only possible when systems are structured correctly and machine-readable. Most design system leads are still having this conversation.",
    challenges: [
      "935 variants renamed across 72 component sets (~24 hrs saved).",
      "75 orphaned bindings rebound.",
      "34 stale bindings resolved.",
      "8+ reusable AI skills shared across the team, increasing efficiency every sprint."
    ],
    reflection: {
      worked: "Building adoption infrastructure before pushing the system. Treating adoption as a cultural challenge, not a tooling one. The AI skills library creates compounding efficiency.",
      improve: "I'd formalise the AI skill documentation earlier. The workflows compounded fast but onboarding others to them took longer than expected.",
      learned: "AI-augmented design ops is only viable when the underlying system is architecturally sound. Machine readability is a prerequisite, not a feature."
    }
  },
  {
    shortTitle: "DStv Migration",
    title: "DStv Design System Migration",
    client: "MultiChoice · Design System Migration",
    role: "Senior Product Designer",
    period: "Oct 2021 – Aug 2022",
    scale: "12 African markets · 1,017+ assets",
    cover: "portfolio images/DStv cover.png",
    problem: "DStv's design was fragmented across Sketch and Adobe XD and there was no shared library. Files were locked in personal clouds, and 12 African markets each had their own different brand requirements. Designers duplicated effort, developers worked from wrong versions, and the existing governance was unmaintained.",
    pullquote: "Chaos at scale needs systems at scale.",
    did: [
      "Built a formal evidence-based business case to migrate to Figma using industry adoption data, brand case studies (GitHub, Zoom, BT), and a structured 6-week risk-mitigation plan.",
      "Audited existing UI across Sketch and XD, consolidating fragmented patterns into a governed Figma component library with proper foundations.",
      "Delivered the DStv Master UI Design System (1,017+ assets) — brand foundations, unified components, regional variants for 12 markets, and a pattern system derived from the DStv logo geometry.",
      "Partnered with engineering to make handoff predictable, eliminating file version confusion and duplicate work across distributed teams.",
      "Stakeholders described the post-migration experience as transformative in terms of collaboration and access.",
      "Trained the internal team on Figma workflows, component usage, and contribution guidelines to ensure self-sufficiency post-handover."
    ],
    outcomes: [
      { count: 12, lab: "Markets unified under one system" },
      { count: 100, suffix: "%", lab: "Team adoption" },
      { count: 1017, suffix: "+", lab: "Design assets delivered" },
      { num: "131MB", lab: "System file size" },
      { count: 6, suffix: " weeks", lab: "Migration timeline" },
      { num: "↓ Drift", lab: "Reduced design-to-dev inconsistency" }
    ],
    tools: ["Figma", "Sketch", "Adobe XD", "Design Systems"],
    approach: "Structured 6-week phased approach. Week 1–2: audit and consolidation. Week 3–4: component rebuild with style alignment. Week 5–6: team migration, training, and handover.",
    pullquote2: "Convincing a running team to pause, rebuild, and trust the investment would pay off was the real work.",
    challenges: [
      "12+ products across 6 fragmented Sketch and XD libraries with no shared governance.",
      "File version confusion, with designers working from outdated copies in personal cloud storage.",
      "12 African markets each requiring regional brand adaptations within one unified system.",
      "Convincing a delivery team mid-sprint to invest in migration without pausing output."
    ],
    reflection: {
      worked: "Building the business case with external evidence before pushing the migration. Partnering with engineering from day one so the system mapped to their codebase, not just the design file.",
      improve: "I'd document the migration playbook as a reusable framework earlier. The process was repeatable but lived in my head too long before being formalised.",
      learned: "Every design system migration is a change management exercise. The tools move in weeks but rebuilding trust in a shared source of truth takes longer."
    }
  },
  {
    shortTitle: "Sasfin Ecosystem",
    title: "Sasfin Digital Ecosystem",
    client: "Sasfin Bank · Multi-Platform Digital Transformation",
    role: "Mid Product Designer",
    period: "2019 – 2021",
    scale: "Business & personal banking · Multi-platform",
    cover: "portfolio images/sasfin-cover.png",
    problem: "Sasfin's digital presence had fractured into disconnected sub-sites and products with no shared design language. User journeys hit dead ends, CTAs were buried or absent, and the CMS required developer involvement for basic content changes. Onboarding flows were complex and visually dated, driving high drop-off rates. Clients managing finances across business and personal banking channels experienced friction at every touchpoint.",
    pullquote: "Good UX is good business.",
    did: [
      "Led a comprehensive UX audit across all Sasfin digital properties, mapping fragmentation and identifying conversion blockers.",
      "Redesigned the information architecture to create clear, intentional conversion pathways from entry to action.",
      "Established a unified brand system and consistent UI patterns across all products and touchpoints.",
      "Created CMS-driven content templates that gave the marketing team autonomy to publish without developer dependency.",
      "Redesigned the complete onboarding journey using progressive disclosure and research-validated simplification.",
      "Designed and tested high-conversion product landing pages through A/B testing and prototyping cycles, partnering with stakeholders to align product, brand, and compliance."
    ],
    outcomes: [
      { count: 64.9, dec: 1, suffix: "%", lab: "CTR increase on key flows" },
      { count: 52.3, dec: 1, suffix: "%", lab: "First-visitor increase" },
      { count: 86, suffix: "%", lab: "Conversion rate improvement" },
      { count: 41, suffix: "%", lab: "Reduction in drop-off" },
      { num: "#1", lab: "Google Ads impression share" },
      { count: 98, suffix: "%", lab: "Increase in successful conversions" }
    ],
    tools: ["Figma", "Maze", "Miro", "Google Analytics", "A/B Testing", "Adobe CS"],
    approach: "End-to-end ecosystem redesign. Started with a full audit of existing digital properties, then restructured information architecture around conversion intent. Rebuilt UI patterns as a scalable system, redesigned onboarding with progressive disclosure, and handed content control back to the marketing team through templated CMS components.",
    pullquote2: "Convincing a running team to pause, rebuild, and trust the investment would pay off was the real work.",
    challenges: [
      "Multiple disconnected sub-sites with no shared governance or design language between them.",
      "A CMS architecture that made marketing dependent on developers for routine content updates.",
      "Complex onboarding flows causing high drop-off, with no clear data on where users abandoned.",
      "Aligning product, brand, and compliance requirements across both business and personal banking divisions."
    ],
    reflection: {
      worked: "Treating the ecosystem as one connected experience rather than fixing individual pages. The audit-first approach meant every redesign decision was evidence-backed, which made stakeholder alignment straightforward.",
      improve: "I'd push for a shared component library earlier in the engagement. The patterns emerged organically but formalising them sooner would have accelerated the later phases.",
      learned: "Digital transformation at this scale is less about individual screen design and more about creating systems that let teams move independently without fragmenting the experience again."
    }
  },
  {
    shortTitle: "Nike Shapa Soweto",
    title: "Nike Shapa Soweto",
    client: "Nike · Community-Focused Inclusive Design",
    role: "Junior Product Designer",
    period: "Mar 2020 – Oct 2021",
    scale: "Community movement programme · 3 integrated platforms",
    cover: "portfolio images/Nike-cover.png",
    problem: "Nike Shapa Soweto is a free athlete centre in Soweto, under-utilised due to community misperception and lack of digital access. Nike wanted to grow participation through a community-driven movement programme, but high data costs and low-end devices were real barriers for the people the centre was built to serve. The product needed to translate global brand energy into something locally authentic and accessible on the devices and networks people actually use.",
    pullquote: "Design for the users you have, not the users you wish you had.",
    did: [
      "Designed three interconnected surfaces end-to-end: athlete mobile web platform, Nike admin dashboard, and on-site information board — from concept to hi-fidelity.",
      "Solved for data poverty with a low-data mode using SVG pattern replacement for all images, and a USSD registration flow for feature phone users — meaning no smartphone required.",
      "Built safeguarding into the core flow for under-16 users, routed through a guardian-consent path in both web and USSD channels.",
      "Localised the global Nike UI kit with clay accent colours reflecting the physical space and community context, balancing brand expression with accessibility and performance.",
      "Grounded the product in local community research, conducting user testing with community members to validate accessibility assumptions on real devices and networks.",
      "Prototyped and validated flows directly with community users before build, ensuring the product worked within real constraints before engineering investment."
    ],
    outcomes: [
      { num: "3", lab: "Integrated surfaces delivered" },
      { count: 500, suffix: "+", lab: "Weekly visitors served" },
      { num: "USSD", lab: "Feature phone registration support" },
      { num: "3×", lab: "Community engagement increase" },
      { count: 100, suffix: "%", lab: "Data-conscious design" },
      { num: "Bilingual", lab: "English + Zulu interface" }
    ],
    tools: ["Figma", "Adobe XD", "USSD Design", "Inclusive Design"],
    approach: "Dual-channel experience design. Web booking for smartphone users and USSD integration for feature phone users, ensuring equitable access regardless of device. Every design decision filtered through the constraint of real network conditions and real devices in the community. Global Nike UI kit adapted with local materiality — clay tones drawn from the physical centre itself.",
    pullquote2: "Starting from feature phones kept every other decision grounded.",
    challenges: [
      "Designing for extreme data poverty, where image-heavy experiences were a non-starter for most users.",
      "Creating a USSD flow that felt considered and branded within the severe constraints of feature phone interfaces.",
      "Safeguarding minors across two fundamentally different channel types with different technical capabilities.",
      "Balancing Nike's global brand standards with the need for locally authentic, community-grounded expression."
    ],
    reflection: {
      worked: "Starting from the hardest constraint — feature phones and data poverty — and designing up, rather than designing for smartphones and trying to degrade gracefully. The USSD-first thinking kept the entire experience honest.",
      improve: "I'd involve community members earlier in the concept phase, not just validation. The research confirmed our direction but co-design from day one would have surfaced nuances we discovered late.",
      learned: "Inclusive design means the hardest constraint shapes the entire product. Designing for the majority of users and considering their needs and constraints made the entire experience more honest."
    }
  }
];

export const onboardResult = {
  phases: [
    {
      label: 'First 30 Days',
      weeks: [
        {
          week: 1,
          theme: 'Orient before you execute',
          goals: [
            'Understand the team\'s current priorities and how decisions get made',
            'Learn the RFC and design doc process — do not write one yet',
            'Meet your direct manager, skip-level, and at least two peers',
          ],
          actions: [
            'Shadow David Park (Staff Engineer) on one active work stream — observer only',
            'Read the last 3 merged RFCs in the platform org to internalize the expected format and depth',
            'Book 30-min intros with Maya Chen, David Park, and Sarah Wu in week 1',
            'Set up your local dev environment; resist jumping into tickets until week 2',
          ],
        },
        {
          week: 2,
          theme: 'Build context on the systems you\'ll own',
          goals: [
            'Understand the existing event streaming architecture well enough to explain it',
            'Map the oncall responsibilities you\'ll eventually take on',
            'Start building a working relationship with Jordan Lee (SRE)',
          ],
          actions: [
            'Book oncall shadow session with Jordan Lee — understand what pages, what runbooks exist, what\'s missing',
            'Trace one production event from ingestion to storage; document what you learn',
            'Read the existing design docs for the event streaming pipeline — annotate questions for David',
            'First 1:1 with Maya: align on what "success by day 30" looks like in her eyes',
          ],
        },
        {
          week: 3,
          theme: 'Expand your stakeholder map',
          goals: [
            'Meet Tom Nguyen and understand the adjacent platform team\'s dependencies',
            'Understand Sarah Wu\'s product roadmap as it relates to the pipeline migration',
            'Identify the most important informal influencers in the org',
          ],
          actions: [
            'Book intro with Tom Nguyen — ask specifically about cross-team dependencies that touch the pipeline',
            '1:1 with Sarah Wu: understand what the pipeline migration unblocks from a product perspective',
            'Ask David: "Who are the people I should know whose names don\'t appear on org charts?"',
            'Draft a lightweight stakeholder map for your own reference — update it weekly',
          ],
        },
        {
          week: 4,
          theme: 'Scope the deliverable and validate your understanding',
          goals: [
            'Have enough context to write a meaningful project brief for the design doc',
            'Identify the 3 biggest unknowns that the design doc will need to resolve',
            'Get explicit alignment with Maya on the design doc\'s scope before you write a word',
          ],
          actions: [
            'Write a one-page problem statement for the migration — share with David and Sarah for a gut-check',
            'Schedule a scoping conversation with Maya: "Here\'s what I plan to cover in the design doc — does this match your expectations?"',
            'List the open questions you cannot yet answer; these become your research agenda for weeks 5–8',
            'Ask David to recommend two engineers who know the legacy pipeline best — book time with them',
          ],
        },
      ],
    },
    {
      label: 'Days 31–60',
      milestones: [
        {
          title: 'Deep technical investigation complete',
          description:
            'You\'ve done the legwork: interviewed the engineers who built the legacy system, run experiments to validate your assumptions, and mapped the migration\'s failure modes. You know what you don\'t know — and you have answers for most of it.',
          successLooks:
            'David reviews your research notes and says he learned something he didn\'t already know. You can explain the migration\'s three biggest risks without referring to notes.',
        },
        {
          title: 'Design doc first draft shared for comment',
          description:
            'A working draft is circulated to Maya, David, Sarah, and Jordan. It proposes a concrete approach, names the tradeoffs explicitly, and asks reviewers specific questions rather than requesting general feedback.',
          successLooks:
            'Reviewers respond with substantive technical comments — not "looks good" — within a week. Sarah can articulate the product impact section in her own words.',
        },
        {
          title: 'Oncall readiness checkpoint',
          description:
            'A structured conversation with Jordan Lee confirming you\'re ready to take a rotation. You\'ve reviewed all relevant runbooks and identified at least two that need updating.',
          successLooks:
            'Jordan is comfortable adding you to the rotation. You\'ve submitted at least one runbook improvement.',
        },
      ],
    },
    {
      label: 'Days 61–90',
      milestones: [
        {
          title: 'Design doc approved and signed off',
          description:
            'The doc has gone through at least one revision cycle, addressed the reviewers\' substantive concerns, and received explicit sign-off from Maya and David. The migration approach is decided.',
          successLooks:
            'Maya marks the doc "approved" in whatever system the team uses. David has no outstanding objections. Sarah has signed off on the product impact framing.',
        },
        {
          title: 'Migration kickoff scoped',
          description:
            'Based on the approved design doc, you\'ve drafted an initial project plan: phases, milestones, and the first sprint of implementation work broken into tickets.',
          successLooks:
            'The team has enough clarity to start executing without you in the room. Engineering estimates exist for at least the first phase.',
        },
        {
          title: '90-day retrospective with Maya',
          description:
            'A structured conversation with your manager about what you\'ve learned, what\'s gone well, and where you want to invest in the next 90 days.',
          successLooks:
            'Maya says you\'ve met or exceeded her day-85 expectation. You have a clear answer to "what do I want to be known for at this company in two years?"',
        },
      ],
    },
  ],
  stakeholders: [
    {
      name: 'Maya Chen',
      role: 'Engineering Manager (direct)',
      meetBy: 'Day 1',
      why: 'Sets your context, priorities, and success criteria. Alignment here determines everything else.',
    },
    {
      name: 'David Park',
      role: 'Staff Engineer, technical mentor',
      meetBy: 'Day 1',
      why: 'Your primary technical guide. He knows where the bodies are buried in the platform codebase.',
    },
    {
      name: 'Sarah Wu',
      role: 'Product Manager, primary PM partner',
      meetBy: 'Week 2',
      why: 'Owns the product case for the migration. You need her to sign off on the design doc\'s scope.',
    },
    {
      name: 'Jordan Lee',
      role: 'SRE lead, oncall handoff',
      meetBy: 'Week 2',
      why: 'Controls your oncall readiness. Understanding their runbooks early reduces anxiety and builds credibility.',
    },
    {
      name: 'Tom Nguyen',
      role: 'EM of adjacent platform team',
      meetBy: 'Week 3',
      why: 'Cross-team dependencies you don\'t know about yet will surface in your design doc. Better to find them now.',
    },
  ],
  resources: [
    {
      title: 'Designing Data-Intensive Applications — Kleppmann',
      type: 'book',
      rationale: 'The event streaming migration will force decisions about durability, ordering, and fault tolerance. This is the canonical reference for those tradeoffs.',
    },
    {
      title: 'Internal RFC archive (last 12 months)',
      type: 'doc',
      rationale: 'The fastest way to calibrate what "a good design doc" means here specifically — not in general.',
    },
    {
      title: 'David Park',
      type: 'person',
      rationale: 'Block 30 minutes weekly through day 60. He\'s a faster path to institutional knowledge than any document.',
    },
    {
      title: 'Apache Kafka documentation — Streams and Consumer Groups',
      type: 'doc',
      rationale: 'Likely relevant to the pipeline migration architecture. Get fluent in the vocabulary before writing the design doc.',
    },
  ],
  watchouts: [
    'The instinct to prove yourself by shipping fast will be strong, especially coming from a startup. Resist it. Credibility at a large company is built by asking great questions before writing code, not by heroic output in week 2.',
    'RFC culture means your first major artifact will be read critically by people you haven\'t met. The writing quality matters as much as the technical content. Budget more time for the doc than you think you need.',
    'The dedicated SRE team is a resource, not a handoff. Don\'t assume that "there\'s an SRE for that" means you don\'t need to understand reliability. Jordan Lee should be a collaborator on the design doc, not a reviewer.',
    'Informal leadership from your startup days won\'t transfer automatically. The 2 engineers you managed informally are not here. Build fresh credibility through technical rigor and reliability — your opinion will carry more weight six months in than it does today.',
  ],
  successMetrics: [
    {
      milestone: 'Stakeholder coverage',
      metric: 'All 5 key stakeholders met by end of week 3; stakeholder map updated',
    },
    {
      milestone: 'Design doc first draft',
      metric: 'Circulated by day 45 with specific review questions for each stakeholder',
    },
    {
      milestone: 'Design doc sign-off',
      metric: 'Explicit approval from Maya and David by day 85',
    },
    {
      milestone: 'Oncall readiness',
      metric: 'Jordan Lee confirmation; at least one runbook improvement submitted by day 60',
    },
    {
      milestone: 'Manager alignment',
      metric: 'Maya rates performance as "met expectations" or above in 90-day retro',
    },
  ],
};

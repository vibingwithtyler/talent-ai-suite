export const growResult = {
  roleMatches: [
    {
      role: 'Head of Talent Acquisition, Technology',
      topCandidates: [
        {
          name: 'Marcus Chen',
          currentRole: 'Talent Acquisition Manager',
          readiness: 'ready_now',
          matchScore: 94,
          rationale:
            'Marcus has been functionally running this org for the past 8 months — the failed external hire created a vacuum he stepped into. He built the structured interviewing program, owns the CTO relationship, and has the metrics to back a VP-level business case. The only missing credential is the title.',
          gaps: ['Org-wide budget ownership', 'Executive-level board/C-suite presentation experience'],
          conversationStarter:
            "Marcus, I want to be direct with you — the external hire didn't work, and frankly you've been doing a VP job without the VP title or comp. I want to talk about what it would take to make that official.",
        },
      ],
    },
    {
      role: 'Senior HR Business Partner, Studio',
      topCandidates: [
        {
          name: 'Priya Sharma',
          currentRole: 'HR Business Partner, Engineering',
          readiness: 'ready_now',
          matchScore: 88,
          rationale:
            'Priya has explicitly stated she wants to move from technical to creative org support, and she has a pre-HR background in theater that gives her unusual cultural credibility in a studio environment. Her reorg and RIF experience is exactly what a Studio HRBP will need.',
          gaps: ['Entertainment industry-specific labor considerations', 'Union/guild familiarity'],
          conversationStarter:
            "Priya, you mentioned in your review that you want to support a more creative org. The Studio HRBP role just opened — before we post it externally I want to know if that's something you'd want to explore.",
        },
        {
          name: 'David Torres',
          currentRole: 'HR Business Partner, Sales',
          readiness: 'ready_soon',
          matchScore: 71,
          rationale:
            'David has the ER and creative problem-solving skills the Studio role requires, and a lateral move to a more visible, higher-complexity org might be exactly what re-engages him. This is as much a retention play as a placement decision.',
          gaps: ['Limited exposure to creative/production org dynamics', 'Needs to rebuild engagement and investment'],
          conversationStarter:
            "David, I hear you've been feeling like the path forward isn't clear here. I want to show you something — there's a Studio HRBP role opening that I think is a bigger stage than what you have now. Let's talk about it seriously.",
        },
      ],
    },
    {
      role: 'People Analytics Lead',
      topCandidates: [
        {
          name: 'Jordan Williams',
          currentRole: 'People Analyst',
          readiness: 'ready_soon',
          matchScore: 76,
          rationale:
            'Jordan built the core analytics infrastructure and has the technical foundation. The gap is end-to-end ownership and people management — neither of which is deep experience yet. A structured 90-day bridge plan (assign them a project lead role, pair with a senior PM mentor) closes this gap before the role is filled.',
          gaps: ['People management', 'End-to-end project ownership', 'Executive-level presentation cadence'],
          conversationStarter:
            "Jordan, I want to give you a heads up — the People Analytics Lead role is being defined right now, and I think you're the most natural internal candidate. Here's what I want to do to set you up: I'm going to give you ownership of the next workforce planning cycle end-to-end. If that goes well, the job is yours.",
        },
      ],
    },
    {
      role: 'Global Mobility & Immigration Manager',
      topCandidates: [
        {
          name: 'Sarah Park',
          currentRole: 'Recruiting Operations Specialist',
          readiness: 'ready_now',
          matchScore: 89,
          rationale:
            "Sarah has processed 40+ H-1B petitions as the operational lead — she's been doing the core work of this role without the title or scope. She has the immigration depth, the vendor management experience, and the operational rigor. This is a correction, not a promotion.",
          gaps: ['Senior-level stakeholder management', 'Policy design (vs. policy execution)', 'International assignment program experience beyond US immigration'],
          conversationStarter:
            "Sarah, I want to have an honest conversation. You've been doing immigration work at a level that most Global Mobility Managers don't reach, and you haven't been recognized for it. That changes now — I want to talk about the Global Mobility Manager role and what it would mean for you.",
        },
      ],
    },
  ],
  mobilityRisks: [
    {
      name: 'Marcus Chen',
      signal: 'Has received two external approaches in the last quarter and was passed over for a VP hire that subsequently failed. Eight months of doing VP-level work without VP recognition or comp is a predictable attrition pattern.',
      recommendation: 'This is a 30-day window. Extend a VP offer or have a credible, specific conversation about timeline. A "we value you" conversation without a concrete path will accelerate his exit.',
    },
    {
      name: 'David Torres',
      signal: 'Two peers have directly heard him mention conversations with a competitor recruiter. His manager flagged visible disengagement since the senior HRBP pass-over. This is past the early warning stage.',
      recommendation: 'Do not wait for a performance conversation. The Studio HRBP move is a genuine opportunity that could re-engage him — but the window is short. If he gets an external offer before an internal one, he will likely take it.',
    },
    {
      name: 'Sarah Park',
      signal: 'Consistently strong performer with no promotion in 3 years and documented frustration about lack of visibility and growth path. High institutional knowledge, high flight risk if left unaddressed.',
      recommendation: "The Global Mobility role solves this immediately and cleanly. If that role doesn't move forward, a title correction and scope expansion in her current org is the minimum intervention to retain her.",
    },
  ],
  talentInsights: [
    'Three of five employees in this pool have documented growth aspirations that have not been acted on. This is a systemic pattern, not individual manager failure — it suggests the internal mobility process is not surfacing or acting on stated career interests in time.',
    'Two of the four open roles can be filled internally with ready-now candidates (Head of TA with Marcus, Global Mobility with Sarah). Posting these externally would be both slower and riskier than the internal path.',
    'The failed external VP of TA hire is now a compounding problem: Marcus absorbed the work, was not compensated for it, and is now being recruited externally. The cost of inaction on his promotion significantly exceeds the cost of the promotion itself.',
    'Jordan Williams represents a common analytics talent pattern: deep technical contributor who wants to lead but has not been given a structured path to prove it. A defined 90-day bridge plan is more efficient than either external hiring or waiting another review cycle.',
  ],
  quickWins: [
    {
      employee: 'Marcus Chen',
      role: 'Head of Talent Acquisition, Technology',
      action: 'Schedule a direct conversation this week with a concrete offer or specific 60-day timeline. Do not let another week pass without this conversation on the calendar.',
    },
    {
      employee: 'Sarah Park',
      role: 'Global Mobility & Immigration Manager',
      action: "Bring Sarah into the role scoping conversation before the job description is finalized — both to validate the scope and to signal that this conversation is about her specifically, not a general posting.",
    },
    {
      employee: 'Priya Sharma',
      role: 'Senior HR Business Partner, Studio',
      action: 'Have a exploratory conversation before the role is posted. She has the skills and the stated interest — the only question is whether the timing works for her.',
    },
  ],
};

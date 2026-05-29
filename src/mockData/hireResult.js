export const hireResult = {
  recommendation: 'hire',
  confidence: 82,
  signalSummary:
    'Three of four interviewers provided specific, behavioral evidence of strong strategic thinking, technical fluency, and prioritization under pressure. The panel reached clear consensus on her data-driven approach and ability to partner with engineering. One dissenting voice relied entirely on non-competency language and provided no evaluable evidence against any assessed dimension.',
  biasFlags: [
    "Interviewer 2 cited \"seemed nervous\" — nervousness is not a competency and correlates with interview conditions, not job performance. Discard as signal.",
    "Interviewer 2 cited \"culture fit\" and \"energy felt off\" — vague, non-behavioral language with no grounding in the role's competency model. Raises consistency concern.",
  ],
  calibrationQuestions: [
    'Interviewer 2: can you name a specific moment or behavior that drove the "energy felt off" read — something observable rather than a felt impression?',
    'Does the panel agree that prioritization and data fluency were both strongly evidenced? Any interviewer who sees gaps there should surface them now.',
    'The roadmap dependency catch in the exercise: does the panel read that as a strong strategic signal, or table stakes at this level?',
  ],
  minoritySignal:
    "Interviewer 3 noted she specifically asked about the measurement infrastructure before accepting any timeline — an unusually sophisticated indicator of operational maturity that the rest of the panel didn't surface or probe.",
  competencyCoverage: [
    { competency: 'Strategic thinking',             coverage: 'strong'   },
    { competency: 'Technical fluency',              coverage: 'strong'   },
    { competency: 'Cross-functional communication', coverage: 'moderate' },
    { competency: 'Prioritization',                 coverage: 'strong'   },
    { competency: 'Data-driven decision making',    coverage: 'strong'   },
  ],
};

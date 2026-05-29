export const jobReqsDb = [
  {
    id: 'jr1',
    title: 'Senior Product Manager, Platform',
    department: 'Product',
    level: 'Senior',
    competencies: 'strategic thinking, technical fluency, cross-functional communication, prioritization, data-driven decision making',
    interviewCount: 4,
  },
  {
    id: 'jr2',
    title: 'Staff Engineer, Infrastructure',
    department: 'Engineering',
    level: 'Staff',
    competencies: 'systems design, technical leadership, mentorship, operational excellence, cross-team influence',
    interviewCount: 2,
  },
  {
    id: 'jr3',
    title: 'Director of Content Strategy, LATAM',
    department: 'Content',
    level: 'Director',
    competencies: 'regional market knowledge, stakeholder management, content investment strategy, executive communication, creative judgment',
    interviewCount: 2,
  },
  {
    id: 'jr4',
    title: 'Senior Recruiter, Technical',
    department: 'Talent Acquisition',
    level: 'Senior',
    competencies: 'sourcing strategy, candidate experience, hiring manager partnership, data fluency, offer negotiation',
    interviewCount: 1,
  },

  {
    id: 'jr5',
    title: 'Head of People Analytics',
    department: 'HR',
    level: 'Head',
    competencies: 'analytics strategy, SQL and data visualization, executive communication, people management, business partnering',
    interviewCount: 0,
  },
  {
    id: 'jr6',
    title: 'Engineering Manager, Consumer Product',
    department: 'Engineering',
    level: 'Manager',
    competencies: 'people management, technical credibility, delivery execution, cross-functional partnership, recruiting',
    interviewCount: 0,
  },
  {
    id: 'jr7',
    title: 'Senior Brand Designer',
    department: 'Marketing',
    level: 'Senior',
    competencies: 'brand systems, craft and execution, cross-functional collaboration, creative judgment, feedback integration',
    interviewCount: 3,
  },
  {
    id: 'jr8',
    title: 'Senior Data Scientist, Recommendations',
    department: 'Analytics',
    level: 'Senior',
    competencies: 'ML modeling, experimentation and causal inference, production systems, communication of results, technical collaboration',
    interviewCount: 0,
  },
  {
    id: 'jr9',
    title: 'Senior Applied AI Lead, Talent',
    department: 'HR',
    level: 'Senior',
    competencies: 'AI prototyping and product development, LLM and prompt engineering, talent domain expertise, cross-functional stakeholder communication, rapid iteration and delivery',
    interviewCount: 1,
  },
];

export const candidatesDb = [
  // jr1 — Sr PM, Platform (4 interviews completed + 3 in pipeline)
  { id: 'c1',  name: 'Priya Mehta',      company: 'Spotify',       source: 'LinkedIn', stage: 'Pending Decision', roleId: 'jr1' },
  { id: 'c2',  name: 'James Park',       company: 'Google',        source: 'Referral', stage: 'Offer Extended',   roleId: 'jr1' },
  { id: 'c3',  name: 'Dana Osei',        company: 'Hulu',          source: 'Agency',   stage: 'Closed',           roleId: 'jr1' },
  { id: 'c4',  name: 'Marco Vitale',     company: 'Apple',         source: 'LinkedIn', stage: 'Closed',           roleId: 'jr1' },
  { id: 'c17', name: 'Tanya Osei',       company: 'Uber',          source: 'LinkedIn', stage: 'On Hold',          roleId: 'jr1' },
  { id: 'c18', name: 'Derek Pham',       company: 'DoorDash',      source: 'Referral', stage: 'Closed',           roleId: 'jr1' },
  { id: 'c19', name: 'Rachel Burns',     company: 'Figma',         source: 'LinkedIn', stage: 'Closed',           roleId: 'jr1' },

  // jr2 — Staff Engineer, Infrastructure (2 interviews completed + 3 on hold)
  { id: 'c5',  name: 'Leila Rashidi',    company: 'Stripe',        source: 'Referral', stage: 'Offer Extended',   roleId: 'jr2' },
  { id: 'c6',  name: 'Andre Collins',    company: 'Cloudflare',    source: 'LinkedIn', stage: 'Pending Decision', roleId: 'jr2' },
  { id: 'c20', name: 'Maya Goldstein',   company: 'Databricks',    source: 'Referral', stage: 'On Hold',          roleId: 'jr2' },
  { id: 'c21', name: 'Kevin Obi',        company: 'Snowflake',     source: 'LinkedIn', stage: 'Closed',           roleId: 'jr2' },
  { id: 'c22', name: 'Sara Lindqvist',   company: 'MongoDB',       source: 'Agency',   stage: 'Closed',           roleId: 'jr2' },

  // jr3 — Director Content Strategy, LATAM (2 interviews completed + 3 on hold)
  { id: 'c7',  name: 'Sofia Vargas',     company: 'Warner Bros.',  source: 'Referral', stage: 'Offer Extended',   roleId: 'jr3' },
  { id: 'c8',  name: 'Diego Fuentes',    company: 'Paramount+',    source: 'LinkedIn', stage: 'Closed',           roleId: 'jr3' },
  { id: 'c23', name: 'Isabela Rocha',    company: 'Globo',         source: 'Referral', stage: 'On Hold',          roleId: 'jr3' },
  { id: 'c24', name: 'Andrés Molina',    company: 'Televisa',      source: 'Agency',   stage: 'Closed',           roleId: 'jr3' },
  { id: 'c25', name: 'Camila Ferreira',  company: 'HBO Max LATAM', source: 'LinkedIn', stage: 'Closed',           roleId: 'jr3' },

  // jr4 — Sr Recruiter, Technical (1 interview completed + 3 in pipeline)
  { id: 'c9',  name: 'Keisha Brown',     company: 'Meta',          source: 'LinkedIn', stage: 'Debrief',          roleId: 'jr4' },
  { id: 'c26', name: 'Jordan Ellis',     company: 'Salesforce',    source: 'Referral', stage: 'Onsite',           roleId: 'jr4' },
  { id: 'c27', name: 'Priya Kapoor',     company: 'LinkedIn',      source: 'LinkedIn', stage: 'Phone Screen',     roleId: 'jr4' },
  { id: 'c28', name: 'Marcus Webb',      company: 'Greenhouse',    source: 'Agency',   stage: 'Phone Screen',     roleId: 'jr4' },

  // jr5 — Head of People Analytics (0 interviews — in early pipeline)
  { id: 'c10', name: 'Ryan Nakamura',    company: 'Airbnb',        source: 'Agency',   stage: 'Phone Screen',     roleId: 'jr5' },
  { id: 'c11', name: 'Amara Diallo',     company: 'Workday',       source: 'LinkedIn', stage: 'Phone Screen',     roleId: 'jr5' },
  { id: 'c29', name: 'Ting Chen',        company: 'Visier',        source: 'LinkedIn', stage: 'Phone Screen',     roleId: 'jr5' },

  // jr6 — EM Consumer Product (0 interviews — in early pipeline)
  { id: 'c12', name: 'Chen Wei',         company: 'Amazon',        source: 'Referral', stage: 'Phone Screen',     roleId: 'jr6' },
  { id: 'c30', name: 'Fatima Nkosi',     company: 'Shopify',       source: 'LinkedIn', stage: 'Phone Screen',     roleId: 'jr6' },

  // jr7 — Sr Brand Designer (3 interviews completed + 3 in pipeline)
  { id: 'c13', name: 'Nina Okafor',      company: 'Disney',        source: 'LinkedIn', stage: 'Offer Extended',   roleId: 'jr7' },
  { id: 'c14', name: 'Theo Bergmann',    company: 'Figma',         source: 'Referral', stage: 'Pending Decision', roleId: 'jr7' },
  { id: 'c15', name: 'Aisha Patel',      company: 'TikTok',        source: 'Agency',   stage: 'Closed',           roleId: 'jr7' },
  { id: 'c31', name: 'Lena Vasquez',     company: 'Pentagram',     source: 'Referral', stage: 'On Hold',          roleId: 'jr7' },
  { id: 'c32', name: 'Omar Shaikh',      company: 'Huge',          source: 'LinkedIn', stage: 'Closed',           roleId: 'jr7' },
  { id: 'c33', name: 'Cici Park',        company: 'IDEO',          source: 'Agency',   stage: 'Closed',           roleId: 'jr7' },

  // jr8 — Sr Data Scientist (0 interviews — in early pipeline)
  { id: 'c16', name: 'Sam Torres',       company: 'DeepMind',      source: 'LinkedIn', stage: 'Phone Screen',     roleId: 'jr8' },
  { id: 'c34', name: 'Yara Hassan',      company: 'Two Sigma',     source: 'Referral', stage: 'Phone Screen',     roleId: 'jr8' },

  // jr9 — Senior Applied AI Lead, Talent (1 interview completed — offer extended)
  { id: 'c35', name: 'Tyler White',      company: 'APR Consulting / Raytheon', source: 'Referral', stage: 'Offer Extended', roleId: 'jr9' },
];

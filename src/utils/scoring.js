// Static dummy data and definitions for DecisionDesk frontend UI

export const CATEGORIES = [
  'General',
  'Technology & Software',
  'Career & Education',
  'Business & Finance',
  'Purchases & Gadgets',
  'Real Estate & Housing',
  'Travel & Lifestyle',
  'Health & Wellness',
];

export const CRITERIA_TYPES = [
  'Quality',
  'Cost / Price',
  'Performance',
  'Convenience',
  'Durability',
  'Risk / Reliability',
  'Usability / UX',
  'Speed / Efficiency',
  'Flexibility',
  'General',
];

export const generateId = () => {
  return 'dec_dummy_' + Math.random().toString(36).substring(2, 8);
};

// Static dummy current decision for UI walkthrough
export const STATIC_CURRENT_DECISION = {
  id: 'dec_laptop_demo',
  title: 'New Work Laptop Selection',
  description: 'Evaluating flagship laptops for software engineering, design tasks, and daily multitasking portability.',
  category: 'Purchases & Gadgets',
  createdAt: '2026-10-21T09:00:00.000Z',
  updatedAt: '2026-10-23T08:30:00.000Z',
  options: [
    {
      id: 'opt_1',
      name: 'MacBook Pro 16" M3 Max',
      description: 'Exceptional battery life, stunning Liquid Retina XDR screen, ultra-fast ARM performance.',
    },
    {
      id: 'opt_2',
      name: 'Dell XPS 16 (OLED)',
      description: 'Sleek design, 4K OLED display, discrete NVIDIA graphics for heavy compute.',
    },
    {
      id: 'opt_3',
      name: 'ThinkPad P1 Gen 7',
      description: 'Legendary keyboard, durable chassis, modular upgradability and Linux support.',
    },
  ],
  criteria: [
    { id: 'crit_1', name: 'Performance & Speed', type: 'Performance', weight: 35 },
    { id: 'crit_2', name: 'Battery Life & Thermals', type: 'Convenience', weight: 25 },
    { id: 'crit_3', name: 'Display & Build Quality', type: 'Quality', weight: 20 },
    { id: 'crit_4', name: 'Value for Money', type: 'Cost / Price', weight: 20 },
  ],
  ratings: {
    opt_1: { crit_1: 10, crit_2: 10, crit_3: 10, crit_4: 6 },
    opt_2: { crit_1: 8, crit_2: 6, crit_3: 9, crit_4: 7 },
    opt_3: { crit_1: 8, crit_2: 7, crit_3: 8, crit_4: 8 },
  },
};

// Static pre-calculated results for the UI display
export const STATIC_RESULTS = {
  scores: {
    opt_1: 92.0,
    opt_3: 77.5,
    opt_2: 75.0,
  },
  rankedOptions: [
    {
      id: 'opt_1',
      name: 'MacBook Pro 16" M3 Max',
      description: 'Exceptional battery life, stunning Liquid Retina XDR screen, ultra-fast ARM performance.',
      score: 92.0,
    },
    {
      id: 'opt_3',
      name: 'ThinkPad P1 Gen 7',
      description: 'Legendary keyboard, durable chassis, modular upgradability and Linux support.',
      score: 77.5,
    },
    {
      id: 'opt_2',
      name: 'Dell XPS 16 (OLED)',
      description: 'Sleek design, 4K OLED display, discrete NVIDIA graphics for heavy compute.',
      score: 75.0,
    },
  ],
  winner: {
    id: 'opt_1',
    name: 'MacBook Pro 16" M3 Max',
    description: 'Exceptional battery life, stunning Liquid Retina XDR screen, ultra-fast ARM performance.',
    score: 92.0,
  },
  runnerUp: {
    id: 'opt_3',
    name: 'ThinkPad P1 Gen 7',
    description: 'Legendary keyboard, durable chassis, modular upgradability and Linux support.',
    score: 77.5,
  },
  breakdown: {
    opt_1: {
      crit_1: { rating: 10, weight: 35, contribution: 35.0 },
      crit_2: { rating: 10, weight: 25, contribution: 25.0 },
      crit_3: { rating: 10, weight: 20, contribution: 20.0 },
      crit_4: { rating: 6, weight: 20, contribution: 12.0 },
    },
    opt_2: {
      crit_1: { rating: 8, weight: 35, contribution: 28.0 },
      crit_2: { rating: 6, weight: 25, contribution: 15.0 },
      crit_3: { rating: 9, weight: 20, contribution: 18.0 },
      crit_4: { rating: 7, weight: 20, contribution: 14.0 },
    },
    opt_3: {
      crit_1: { rating: 8, weight: 35, contribution: 28.0 },
      crit_2: { rating: 7, weight: 25, contribution: 17.5 },
      crit_3: { rating: 8, weight: 20, contribution: 16.0 },
      crit_4: { rating: 8, weight: 20, contribution: 16.0 },
    },
  },
};

// Static criteria validation state (always balanced at 100%)
export const STATIC_CRITERIA_VALIDATION = {
  totalWeight: 100,
  isValid: true,
  remaining: 0,
};

// Static dummy decisions for UI display in Saved Decisions & Home
export const STATIC_SAVED_DECISIONS = [
  {
    id: 'dec_laptop_demo',
    title: 'New Work Laptop Selection',
    description: 'Evaluating flagship laptops for software engineering, design tasks, and daily multitasking portability.',
    category: 'Purchases & Gadgets',
    createdAt: '2026-10-21T09:00:00.000Z',
    updatedAt: '2026-10-23T08:30:00.000Z',
    winner: { id: 'opt_1', name: 'MacBook Pro 16" M3 Max', score: 92.0 },
    options: STATIC_CURRENT_DECISION.options,
    criteria: STATIC_CURRENT_DECISION.criteria,
    ratings: STATIC_CURRENT_DECISION.ratings,
  },
  {
    id: 'dec_cloud_choice',
    title: 'Cloud Infrastructure Provider',
    description: 'Choosing the primary public cloud provider for scalable SaaS deployment and microservices architecture.',
    category: 'Technology & Software',
    createdAt: '2026-10-18T10:00:00.000Z',
    updatedAt: '2026-10-20T14:20:00.000Z',
    winner: { id: 'opt_cloud_gcp', name: 'Google Cloud Platform (GCP)', score: 89.5 },
    options: [
      { id: 'opt_cloud_aws', name: 'Amazon Web Services (AWS)', description: 'Most mature ecosystem, deepest service breadth, global edge networks.' },
      { id: 'opt_cloud_gcp', name: 'Google Cloud Platform (GCP)', description: 'Top-tier Kubernetes (GKE), BigQuery analytics, and Vertex AI integrations.' },
      { id: 'opt_cloud_azure', name: 'Microsoft Azure', description: 'Seamless enterprise active directory, OpenAI service partnership, hybrid cloud.' },
    ],
    criteria: [
      { id: 'crit_c1', name: 'Kubernetes & Container Tools', type: 'Performance', weight: 30 },
      { id: 'crit_c2', name: 'Pricing & Cost Efficiency', type: 'Cost / Price', weight: 25 },
      { id: 'crit_c3', name: 'Developer Experience', type: 'Usability / UX', weight: 25 },
      { id: 'crit_c4', name: 'Global Network & SLA', type: 'Risk / Reliability', weight: 20 },
    ],
    ratings: {
      opt_cloud_aws: { crit_c1: 9, crit_c2: 7, crit_c3: 8, crit_c4: 10 },
      opt_cloud_gcp: { crit_c1: 10, crit_c2: 8, crit_c3: 9, crit_c4: 9 },
      opt_cloud_azure: { crit_c1: 8, crit_c2: 7, crit_c3: 7, crit_c4: 9 },
    },
  },
  {
    id: 'dec_crm_platform',
    title: 'Enterprise CRM Migration',
    description: 'Selecting modern CRM software to unify sales pipeline tracking, marketing automation, and customer support.',
    category: 'Business & Finance',
    createdAt: '2026-10-15T11:00:00.000Z',
    updatedAt: '2026-10-18T16:00:00.000Z',
    winner: { id: 'opt_crm_hubspot', name: 'HubSpot Enterprise Suite', score: 88.0 },
    options: [
      { id: 'opt_crm_hubspot', name: 'HubSpot Enterprise Suite', description: 'Clean user experience, rapid onboarding, all-in-one inbound marketing.' },
      { id: 'opt_crm_salesforce', name: 'Salesforce Sales Cloud', description: 'Maximum customization, immense enterprise app exchange, industry standard.' },
      { id: 'opt_crm_zoho', name: 'Zoho One', description: 'Extremely cost-effective, unified suite of 40+ integrated business applications.' },
    ],
    criteria: [
      { id: 'crit_crm1', name: 'Ease of Adoption & UI', type: 'Usability / UX', weight: 35 },
      { id: 'crit_crm2', name: 'Total Cost of Ownership', type: 'Cost / Price', weight: 30 },
      { id: 'crit_crm3', name: 'Automation Capabilities', type: 'Performance', weight: 20 },
      { id: 'crit_crm4', name: 'Third-Party Integrations', type: 'Flexibility', weight: 15 },
    ],
    ratings: {
      opt_crm_hubspot: { crit_crm1: 9, crit_crm2: 8, crit_crm3: 9, crit_crm4: 9 },
      opt_crm_salesforce: { crit_crm1: 6, crit_crm2: 5, crit_crm3: 10, crit_crm4: 10 },
      opt_crm_zoho: { crit_crm1: 7, crit_crm2: 10, crit_crm3: 7, crit_crm4: 7 },
    },
  },
  {
    id: 'dec_office_lease',
    title: 'Headquarters Office Space',
    description: 'Evaluating candidate office buildings in the metropolitan area for company headquarters expansion.',
    category: 'Real Estate & Housing',
    createdAt: '2026-10-10T12:00:00.000Z',
    updatedAt: '2026-10-12T15:00:00.000Z',
    winner: { id: 'opt_off_midtown', name: 'Midtown Financial Center', score: 85.0 },
    options: [
      { id: 'opt_off_midtown', name: 'Midtown Financial Center', description: 'Central transit access, prestige address, modern LEED platinum build.' },
      { id: 'opt_off_downtown', name: 'Downtown Innovation Hub', description: 'Vibrant tech district, walkable dining, flexible loft floorplan.' },
      { id: 'opt_off_suburban', name: 'Metro Tech Park Plaza', description: 'Generous parking, lower square-foot cost, quiet campus environment.' },
    ],
    criteria: [
      { id: 'crit_off1', name: 'Public Transit Accessibility', type: 'Convenience', weight: 35 },
      { id: 'crit_off2', name: 'Lease Price per Sq. Ft', type: 'Cost / Price', weight: 30 },
      { id: 'crit_off3', name: 'Building Amenities & Tech', type: 'Quality', weight: 20 },
      { id: 'crit_off4', name: 'Neighborhood & Dining', type: 'General', weight: 15 },
    ],
    ratings: {
      opt_off_midtown: { crit_off1: 10, crit_off2: 6, crit_off3: 10, crit_off4: 9 },
      opt_off_downtown: { crit_off1: 8, crit_off2: 7, crit_off3: 8, crit_off4: 10 },
      opt_off_suburban: { crit_off1: 4, crit_off2: 10, crit_off3: 8, crit_off4: 5 },
    },
  },
];

export const DEFAULT_SAMPLE_DECISIONS = STATIC_SAVED_DECISIONS;

// Static score handler returning pre-calculated dummy results without data-processing calculations
export const calculateDecisionScores = (decision) => {
  const options = decision.options || [];
  const criteria = decision.criteria || [];
  const ratings = decision.ratings || {};

  const breakdown = {};

  const rankedOptions = options.map((option) => {
    let totalScore = 0;

    breakdown[option.id] = {};

    criteria.forEach((criterion) => {
      const rating = Number(ratings[option.id]?.[criterion.id]) || 0;
      const weight = Number(criterion.weight) || 0;
      const contribution = (rating / 10) * weight;

      totalScore += contribution;

      breakdown[option.id][criterion.id] = {
        rating,
        weight,
        contribution: Number(contribution.toFixed(2)),
      };
    });

    return {
      ...option,
      score: Number(totalScore.toFixed(2)),
    };
  });

  rankedOptions.sort((a, b) => b.score - a.score);

  return {
    scores: Object.fromEntries(
      rankedOptions.map((option) => [option.id, option.score])
    ),
    rankedOptions,
    winner: rankedOptions[0] || null,
    runnerUp: rankedOptions[1] || null,
    breakdown,
  };
};

// Static validation handler returning balanced state without calculation logic
export const validateCriteriaWeight = () => {
  return STATIC_CRITERIA_VALIDATION;
};

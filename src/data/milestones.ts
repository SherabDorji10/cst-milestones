/**
 * Milestone data for CST Foundation Journey (2015–2026).
 *
 * PLACEHOLDER CONTENT — not verified historical facts.
 * Replace with verified CST milestones in a future step.
 */

/** Reserved for future AR / media integration per year */
export interface MilestoneMedia {
  image?: string;
  videoUrl?: string;
  audioUrl?: string;
  arMarkerId?: string;
  modelUrl?: string;
  campusLocation?: {
    lat: number;
    lng: number;
    label?: string;
  };
}

export interface MilestoneYear {
  year: number;
  title: string;
  description: string;
  milestones: string[];
  media?: MilestoneMedia;
  /** Subtle background tint shift (0–360 hue) — used for year-aware atmosphere */
  themeHue?: number;
}

export const TIMELINE_START_YEAR = 2015;
export const TIMELINE_END_YEAR = 2026;

export const MILESTONE_YEARS: MilestoneYear[] = [
  {
    year: 2015,
    title: 'Beginning of the Journey',
    description:
      'Placeholder — the opening chapter of CST’s story. Verified milestones will be added in a future step.',
    milestones: [
      'Placeholder milestone — founding context',
      'Placeholder milestone — early vision',
    ],
    themeHue: 210,
  },
  {
    year: 2016,
    title: 'Growing Foundations',
    description:
      'Placeholder — early growth and establishment. Content to be verified and replaced.',
    milestones: [
      'Placeholder milestone — institutional growth',
      'Placeholder milestone — community building',
    ],
    themeHue: 215,
  },
  {
    year: 2017,
    title: 'Building Momentum',
    description:
      'Placeholder — momentum across academics and campus life. Awaiting verified CST records.',
    milestones: [
      'Placeholder milestone — academic programmes',
      'Placeholder milestone — campus development',
    ],
    themeHue: 220,
  },
  {
    year: 2018,
    title: 'Expanding Innovation',
    description:
      'Placeholder — innovation and expansion themes. To be replaced with confirmed history.',
    milestones: [
      'Placeholder milestone — research & innovation',
      'Placeholder milestone — new initiatives',
    ],
    themeHue: 225,
  },
  {
    year: 2019,
    title: 'A New Chapter',
    description:
      'Placeholder — a pivotal year in CST’s journey. Verified details coming in Step 3+.',
    milestones: [
      'Placeholder milestone — transformation',
      'Placeholder milestone — achievements',
    ],
    themeHue: 230,
  },
  {
    year: 2020,
    title: 'Resilience Through Change',
    description:
      'Placeholder — navigating global change with resilience. Historical facts pending verification.',
    milestones: [
      'Placeholder milestone — adaptation',
      'Placeholder milestone — continuity of learning',
    ],
    themeHue: 235,
  },
  {
    year: 2021,
    title: 'Building Forward',
    description:
      'Placeholder — rebuilding and looking ahead. Content will be sourced from CST archives.',
    milestones: [
      'Placeholder milestone — recovery & growth',
      'Placeholder milestone — student initiatives',
    ],
    themeHue: 240,
  },
  {
    year: 2022,
    title: 'Innovation & Impact',
    description:
      'Placeholder — innovation driving impact across disciplines. To be updated with real milestones.',
    milestones: [
      'Placeholder milestone — technology & science',
      'Placeholder milestone — community impact',
    ],
    themeHue: 245,
  },
  {
    year: 2023,
    title: 'Expanding Horizons',
    description:
      'Placeholder — broadening reach and ambition. Verified milestones to follow.',
    milestones: [
      'Placeholder milestone — partnerships',
      'Placeholder milestone — new frontiers',
    ],
    themeHue: 250,
  },
  {
    year: 2024,
    title: 'Strengthening Excellence',
    description:
      'Placeholder — excellence in teaching, research, and service. Awaiting confirmed data.',
    milestones: [
      'Placeholder milestone — academic excellence',
      'Placeholder milestone — institutional strength',
    ],
    themeHue: 255,
  },
  {
    year: 2025,
    title: 'Looking Beyond',
    description:
      'Placeholder — vision for the future. Content to be replaced with verified CST history.',
    milestones: [
      'Placeholder milestone — forward vision',
      'Placeholder milestone — preparation',
    ],
    themeHue: 260,
  },
  {
    year: 2026,
    title: 'A Decade of CST',
    description:
      'Placeholder — celebrating a decade of excellence on Foundation Day. Full history coming soon.',
    milestones: [
      'Placeholder milestone — Foundation Day celebration',
      'Placeholder milestone — a decade reflected',
    ],
    themeHue: 265,
  },
];

export const MILESTONE_YEAR_MAP = new Map(
  MILESTONE_YEARS.map((entry) => [entry.year, entry]),
);

export function getMilestoneByYear(year: number): MilestoneYear | undefined {
  return MILESTONE_YEAR_MAP.get(year);
}

export function getYearProgress(year: number): number {
  const index = year - TIMELINE_START_YEAR;
  const totalIntervals = TIMELINE_END_YEAR - TIMELINE_START_YEAR;
  return Math.round((index / totalIntervals) * 10000) / 100;
}

export function getYearIndex(year: number): number {
  return year - TIMELINE_START_YEAR;
}

/**
 * Publications
 * ------------
 * Entries are sorted newest-first by the page itself, so the order here does not matter.
 */

export type VenueType = 'conference' | 'journal' | 'workshop' | 'preprint';

/** One version of a paper, e.g. its arXiv preprint or its appearance at a conference. */
export interface Venue {
  /** Display name, e.g. "AISTATS 2026" or "arXiv". */
  name: string;
  type: VenueType;
  /** How it was presented. Shown in brackets after the venue name. */
  format?: 'Poster' | 'Spotlight' | 'Oral';
  /** This version of the paper, e.g. its OpenReview, PMLR or arXiv page. The tag links here. */
  paper: string;
}

export interface Publication {
  title: string;
  /** In publication order. Names matching `AUTHOR_NAME` are highlighted. */
  authors: string[];
  /** 1-12 */
  month: number;
  year: number;
  /** One sentence. Not shown on the page; used in the structured data for search engines. */
  description: string;
  /** Concise description for the llms.txt directory, following the venue/date. */
  directorySummary?: string;
  /** One per version of the paper, shown in this order. */
  venues: Venue[];
  /** Slides from a talk on the paper, local path or URL. Shown as a "Presentation" button. */
  presentation?: string;
}

/** Author name to highlight in the author lists. */
export const AUTHOR_NAME = 'Rushil Gupta';

const publications: Publication[] = [
  {
    title: 'A Splitting Method for SDE Terminal-Law Estimation',
    directorySummary: 'with Sandeep Juneja on splitting SDE paths to estimate terminal distributions more accurately than i.i.d. sampling.',
    authors: ['Rushil Gupta', 'Sandeep Juneja'],
    month: 9,
    year: 2026,
    description:
      'Path splitting to estimate the terminal distribution of an SDE, cutting error by 12–26% at equal compute.',
    venues: [
      { name: 'MLxOR @ NeurIPS 2026', type: 'workshop', format: 'Poster', paper: 'https://neurips.cc/virtual/2026/loc/atlanta/171808' },
      { name: 'arXiv', type: 'preprint', paper: 'https://arxiv.org/abs/2609.12513' }
    ],
    presentation: '/research/splitting/scdlds-talk.pdf'
  },
  {
    title: 'Fundamental Limits for Weighted Empirical Approximations of Exponentially Tilted Distributions',
    directorySummary: 'on how accurately a distribution can be exponentially tilted using only samples from it.',
    authors: [
      'Sarvesh Ravichandran Iyer',
      'Himadri Mandal',
      'Dhruman Gupta',
      'Rushil Gupta',
      'Agniv Bandyopadhyay',
      'Achal Bassamboo',
      'Sandeep Kumar Juneja',
      'Varun Gupta'
    ],
    month: 8,
    year: 2026,
    description:
      'A sharp characterisation of how far a distribution can be accurately tilted given a number of samples: hard for unbounded distributions, but much cheaper for bounded ones.',
    venues: [
      { name: 'AISTATS 2026', type: 'conference', format: 'Poster', paper: 'https://proceedings.mlr.press/v300/iyer26a.html' },
      { name: 'arXiv', type: 'preprint', paper: 'https://arxiv.org/abs/2512.23979' }
    ]
  },
  {
    title: 'AdaWeather: Adaptively Mixing Probabilistic Weather Forecasts with Logarithmic Regret',
    directorySummary: 'on adaptively combining probabilistic weather forecasts, with logarithmic regret against the best static mixture.',
    authors: [
      'Saptarishi Dhanuka',
      'Sarvesh Iyer',
      'Manmeet Singh',
      'Mihir More',
      'Rushil Gupta',
      'Dhruman Gupta',
      'Parthasarathi Mukhopadhyay',
      'Sandeep Juneja'
    ],
    month: 6,
    year: 2026,
    description:
      'An adaptive way to combine probabilistic weather forecasts, with logarithmic regret against the best static mixture of forecasters in hindsight.',
    venues: [{ name: 'arXiv', type: 'preprint', paper: 'https://arxiv.org/abs/2606.02663' }]
  }
];

/**
 * The link the title points at: the published proceedings or journal version, else arXiv, else the
 * first version. arXiv stays reachable through its own tag.
 */
export const primaryUrl = (publication: Publication): string =>
  (
    publication.venues.find(venue => venue.type === 'conference' || venue.type === 'journal') ??
    publication.venues.find(venue => venue.name === 'arXiv') ??
    publication.venues[0]
  ).paper;

export default publications;

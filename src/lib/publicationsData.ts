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
  /** One or two lines. */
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
      'A path-splitting method for estimating the terminal distribution of an SDE. We characterise the limiting errors and derive a splitting rule that cuts error by 12–26% over i.i.d. sampling at equal compute, including on image diffusion models.',
    venues: [
      { name: 'MLxOR @ NeurIPS 2026', type: 'workshop', paper: 'https://neurips.cc/virtual/2026/loc/atlanta/171808' },
      { name: 'arXiv', type: 'preprint', paper: 'https://arxiv.org/abs/2609.12513' }
    ],
    presentation: '/research/splitting/scdlds-talk.pdf'
  },
  {
    title: 'Fundamental limits for weighted empirical approximations of tilted distributions',
    directorySummary: 'on the accuracy of self-normalized importance sampling.',
    authors: [
      'Sarvesh Ravichandran Iyer',
      'Himadri Mandal',
      'Dhruman Gupta',
      'Rushil Gupta',
      'Agniv Bandhyopadhyay',
      'Achal Bassamboo',
      'Varun Gupta',
      'Sandeep Juneja'
    ],
    month: 12,
    year: 2025,
    description:
      'A sharp characterisation of how accurately a self-normalized importance sampler can approximate a tilted distribution from samples of the base distribution alone. Bounded random vectors need polynomially many samples in the tilt amount; unbounded ones need super-polynomially many.',
    venues: [
      { name: 'AISTATS 2026', type: 'conference', paper: 'https://proceedings.mlr.press/v300/iyer26a.html' },
      { name: 'arXiv', type: 'preprint', paper: 'https://arxiv.org/abs/2512.23979' }
    ]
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

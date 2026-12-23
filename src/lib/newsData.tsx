/**
 * News
 * ----
 * Short, dated one-liners for the homepage, shown in the order listed here. Keep the newest first.
 */

export interface NewsItem {
  /** Display date, e.g. "Sep 2026" or "Summer 2026". */
  date: string;
  content: React.ReactNode;
}

const news: NewsItem[] = [
  {
    date: 'Dec 2026',
    content: (
      <>
        Presented <a href="https://arxiv.org/abs/2609.12513">A Splitting Method for SDE Terminal-Law Estimation</a> at{' '}
        <a href="https://neurips.cc/virtual/2026/loc/atlanta/171808">MLxOR</a> at NeurIPS 2026 in Atlanta.
      </>
    )
  },
  {
    date: 'Jan 2026',
    content: (
      <>
        <a href="https://proceedings.mlr.press/v300/iyer26a.html">
          Fundamental Limits for Weighted Empirical Approximations of Exponentially Tilted Distributions
        </a>{' '}
        was accepted at AISTATS 2026.
      </>
    )
  }
];

export default news;

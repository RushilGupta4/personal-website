import { absoluteUrl, socialLinks } from '@/lib/constants';
import publications, { primaryUrl } from '@/lib/publicationsData';

export const dynamic = 'force-static';

export function GET(): Response {
  const papers = [...publications]
    .sort((a, b) => b.year - a.year || b.month - a.month)
    .map(publication => {
      const month = new Intl.DateTimeFormat('en', { month: 'long', timeZone: 'UTC' })
        .format(new Date(Date.UTC(publication.year, publication.month - 1, 1)));
      // Describe the paper by its peer-reviewed venue when it has one.
      const reviewed = publication.venues.find(venue => venue.type !== 'preprint');
      const venue = !reviewed
        ? `${month} ${publication.year} preprint`
        : `${reviewed.name} ${reviewed.type === 'workshop' ? 'workshop paper' : 'paper'}`;
      const description = publication.directorySummary
        ? `${venue} ${publication.directorySummary}`
        : `${venue}. ${publication.description}`;
      return `- [${publication.title}](${primaryUrl(publication)}): ${description}`;
    })
    .join('\n');

  const content = `# Rushil Gupta

> Personal website of Rushil Gupta, a Mathematics and Computer
> Science major at Ashoka University. His research interests
> include machine learning, optimisation, and applied probability.

Rushil is a senior at Ashoka University and works at the
Safexpress Centre for Data, Learning and Decision Sciences (SCDLDS)
with Professor Sandeep Juneja. In summer 2026, he visited Professor Peter Glynn
at Stanford University. Previously, he worked on the platforms
team at Sarvam AI from 2024 to 2025.

He is currently interested in the intersection of machine learning
and operations research: using operations research methods to make
ML models more efficient, and using ML models to improve
decision-making.

Outside research, he really enjoys making different types of coffee,
playing squash, and going for walks.

Publication entries distinguish preprints from conference papers.
Blog posts describe experiences at their publication dates and
may not reflect current affiliations.

## Main pages

- [About Rushil](${absoluteUrl('/')}): Current biography and profile links.
- [Publications](${absoluteUrl('/publications')}): Research papers, authors, venues, and source links.
- [Teaching](${absoluteUrl('/teaching')}): Teaching assistant roles at Ashoka University and lecture materials.
- [Résumé](${absoluteUrl('/resume.pdf')}): Education, research, and professional experience.

## Research papers

${papers}

## Profiles and affiliations

- [Google Scholar](${socialLinks.scholar}): Publication and citation profile.
- [SCDLDS](https://scdlds.ashoka.edu.in/): Safexpress Centre for Data, Learning and Decision Sciences at Ashoka University.
- [Sandeep Juneja](https://sandeep-juneja.github.io/): Faculty website.
- [Peter Glynn](https://profiles.stanford.edu/peter-glynn): Stanford faculty profile.
- [Sarvam AI](https://www.sarvam.ai/): Previous employer.

## Optional

- [Blog](${absoluteUrl('/blogs')}): Personal writing about university, internships, and software development.
- [GitHub](${socialLinks.github}): Code and projects.
- [LinkedIn](${socialLinks.linkedin}): Professional profile.
`;

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}

import { AUTHOR_NAME, primaryUrl, type Publication } from '@/lib/publicationsData';
import { cn } from '@/lib/utils';

const linkClass =
  'text-text-primary underline underline-offset-4 decoration-border-main hover:decoration-current transition-colors duration-200';

const PublicationEntry = ({ data }: { data: Publication }) => {
  const reviewed = data.venues.filter(venue => venue.type !== 'preprint');
  const venueLine = reviewed.length ? reviewed.map(venue => (venue.format ? `${venue.name} (${venue.format})` : venue.name)).join(', ') : `${data.venues[0].name}, ${data.year}`;
  const links = [
    ...data.venues.map(venue => ({
      // With several reviewed versions, "paper" alone would be ambiguous.
      label: venue.type === 'preprint' || reviewed.length > 1 ? venue.name : 'paper',
      url: venue.paper
    })),
    ...(data.presentation ? [{ label: 'slides', url: data.presentation }] : [])
  ];

  return (
    <article className="text-base leading-relaxed text-text-secondary">
      <h2 className="text-lg font-bold leading-snug text-text-heading">
        <a href={primaryUrl(data)} target="_blank" rel="noopener noreferrer" className="link-underline link-underline-blue transition-colors duration-200">
          {data.title}
        </a>
      </h2>

      <p className="mt-1">
        {data.authors.map((author, index) => (
          <span key={author}>
            <span className={cn(author === AUTHOR_NAME && 'font-semibold text-text-primary')}>{author}</span>
            {index < data.authors.length - 1 && ', '}
          </span>
        ))}
      </p>
      <p>{venueLine}</p>
      <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
        {links.map(link => (
          <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {link.label}
          </a>
        ))}
      </p>
    </article>
  );
};

export default PublicationEntry;

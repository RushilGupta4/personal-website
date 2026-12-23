import { Fragment } from 'react';
import type { Course } from '@/lib/teachingData';

const linkClass =
  'text-text-primary underline underline-offset-4 decoration-border-main hover:decoration-current transition-colors duration-200';

/** The role and university are the same for every course, so the page intro states them once. */
const TeachingEntry = ({ data }: { data: Course }) => {
  // Cross-listed courses carry several codes; only the first CS one is shown.
  const codes = data.code.split(' / ');
  const displayCode = codes.find(code => code.startsWith('CS-')) ?? codes[0];

  return (
    <article className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 text-base leading-relaxed text-text-secondary">
      <span className="shrink-0 sm:w-32">
        {data.termSeason} {data.termYear}
      </span>

      <div className="min-w-0">
        <h2 className="text-lg font-bold leading-snug text-text-heading">
          {data.courseLink ? (
            <a href={data.courseLink} target="_blank" rel="noopener noreferrer" className="link-underline link-underline-blue">
              {data.name}
            </a>
          ) : (
            data.name
          )}{' '}
          <span className="font-normal text-text-secondary whitespace-nowrap">({displayCode})</span>
        </h2>

        {data.instructors?.length ? (
          <p className="mt-1">
            {data.instructors.length > 1 ? 'Instructors' : 'Instructor'}:{' '}
            {new Intl.ListFormat('en', { style: 'long', type: 'conjunction' }).format(data.instructors)}
          </p>
        ) : null}

        {data.slides?.length ? (
          <p>
            Lectures given:{' '}
            {data.slides.map((slide, index) => (
              <Fragment key={slide.url}>
                {index > 0 && ', '}
                <a href={slide.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {slide.title}
                </a>
              </Fragment>
            ))}
          </p>
        ) : null}
      </div>
    </article>
  );
};

export default TeachingEntry;

import Link from 'next/link';
import { formatShortDate, toISODate } from '@/lib/utils';

const BlogPreview = ({ data }: { data: any }): React.ReactNode => (
  <article className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 md:gap-6">
    <h2 className="min-w-0 text-lg font-bold leading-snug text-text-heading">
      <Link href={`/blogs/${data.slug}`} className="link-underline link-underline-blue transition-colors duration-200">
        {data.title}
      </Link>
    </h2>

    {data.publishDate && (
      <time dateTime={toISODate(data.publishDate)} className="shrink-0 text-sm text-text-secondary whitespace-nowrap">
        {formatShortDate(data.publishDate)}
      </time>
    )}
  </article>
);

export default BlogPreview;

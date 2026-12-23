import Image from 'next/image';
import { formatShortDate, toISODate } from '@/lib/utils';
import profilePic from '@/../public/img/profile_pic.webp';

const BlogInfo = async ({ frontmatter }: { frontmatter: any }) => {
  const pClassName = '!my-0 leading-tight';

  const blogDateString = formatShortDate(frontmatter.publishDate);

  return (
    <div>
      <h1 className={`!my-0 pb-1 md:pb-[6px] text-text-heading border-b-2 border-text-heading`}>{frontmatter.title}</h1>

      {/* Author Info */}
      <div className="mt-4 flex items-center gap-3">
        <div className="size-12 shrink-0 overflow-hidden rounded-full">
          {/* Zoomed in slightly on the face, which sits in the upper half of the photo. */}
          <Image
            src={profilePic}
            width={512}
            height={512}
            sizes="96px"
            className="!my-0 size-full origin-[50%_12%] scale-[1.6] object-cover"
            alt={frontmatter.author}
          />
        </div>
        <div>
          <p className={`${pClassName} text-[1em] text-text-body font-medium`}>{frontmatter.author}</p>
          <p className={`!mt-1 !mb-0 leading-tight text-sm text-text-secondary`}>
            <time dateTime={toISODate(frontmatter.publishDate)}>{blogDateString}</time>
            {` • ${frontmatter.readTime}`}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BlogInfo;

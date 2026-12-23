import { createPageMetadata } from '@/lib/metadata';
import Image from 'next/image';
import { getPostBySlug } from '@/lib/mdx';
import landingPic from '@/../public/img/landing.webp';
import news from '@/lib/newsData';
import SchemaData from '@/components/SchemaData';
import { socialLinks, absoluteUrl, personId, siteId, siteTitle, siteDescription, siteUrl } from '@/lib/constants';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiGooglescholar } from 'react-icons/si';
import { MdOutlineContactPage } from 'react-icons/md';

export const metadata = createPageMetadata({ title: siteTitle, description: siteDescription, path: '/' });

const proseClass =
  'prose prose-lg text-base md:text-[1.0625rem] leading-relaxed max-w-none prose-p:my-0 prose-p:mb-5 last:prose-p:mb-0 prose-a:font-normal prose-a:text-text-primary prose-a:underline prose-a:decoration-border-main prose-a:underline-offset-4 hover:prose-a:decoration-current';
const sectionClass = 'py-8 border-t border-border-light/60';
const sectionHeadingClass = 'mb-4 font-serif text-2xl font-semibold leading-snug text-text-heading';

export default async function Home(): Promise<React.JSX.Element> {
  const { content: about } = await getPostBySlug('about-me', '');

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': siteId,
    url: siteUrl,
    name: siteTitle,
    description: siteDescription,
    inLanguage: 'en'
  };

  const personSchema = {
    '@type': 'Person',
    '@id': personId,
    name: 'Rushil Gupta',
    url: siteUrl,
    description: siteDescription,
    affiliation: {
      '@type': 'Organization',
      name: 'Safexpress Centre for Data, Learning and Decision Sciences',
      url: 'https://scdlds.ashoka.edu.in/',
      parentOrganization: { '@type': 'CollegeOrUniversity', name: 'Ashoka University' }
    },
    image: absoluteUrl('/img/profile_pic.webp'),
    sameAs: [socialLinks.scholar, socialLinks.github, socialLinks.linkedin, socialLinks.twitter]
  };

  return (
    <main>
      <SchemaData data={{ '@graph': [websiteSchema, personSchema] }} />

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 py-8 md:py-12">
        {/* No entrance animation here: hero content that starts at opacity 0 delays first paint and LCP. */}
        <div className="w-[240px] md:w-[300px] shrink-0 md:order-2">
          <div className="relative isolate">
            <div aria-hidden="true" className="pointer-events-none absolute -inset-1 -z-10 rounded-lg bg-gradient-to-tr from-primary-main/5 to-accent-400/5 blur-lg" />
            <div className="overflow-hidden rounded-lg shadow-sm">
              <Image
                src={landingPic}
                alt="Rushil Gupta on the Embarcadero in San Francisco"
                sizes="(min-width: 768px) 300px, 240px"
                className="object-cover w-full aspect-square transition-transform duration-500 hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
                placeholder="blur"
                preload
              />
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-2 mt-4">
            <a
              href={socialLinks.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-background-paper hover:bg-accent-600/90 transition-colors duration-300 group"
              aria-label="Google Scholar Profile"
            >
              <SiGooglescholar size={20} className="text-text-secondary group-hover:text-white" />
            </a>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-background-paper hover:bg-social-github transition-colors duration-300 group"
              aria-label="GitHub Profile"
            >
              <FaGithub size={20} className="text-text-secondary group-hover:text-white" />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-background-paper hover:bg-primary-main/90 transition-colors duration-300 group"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin size={20} className="text-text-secondary group-hover:text-white" />
            </a>
            <a
              href={socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-background-paper hover:bg-primary-main/90 transition-colors duration-300 group"
              aria-label="X (Twitter) Profile"
            >
              <FaXTwitter size={20} className="text-text-secondary group-hover:text-white" />
            </a>
            {/* A plain anchor: next/link would prefetch the whole PDF on every homepage visit. */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-background-paper hover:bg-accent-500/90 transition-colors duration-300 group"
              aria-label="Resume"
            >
              <MdOutlineContactPage size={20} className="text-text-secondary group-hover:text-white" />
            </a>
          </div>
        </div>

        {/* About Me Content */}
        <div className="w-full md:flex-1 md:min-w-0 md:order-1">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-[2.5rem] font-semibold leading-tight">
              <span className="text-primary-main">Rushil Gupta</span>
            </h1>

            <div className={proseClass}>{about}</div>
          </div>
        </div>
      </section>

      <section aria-labelledby="news" className={sectionClass}>
        <h2 id="news" className={sectionHeadingClass}>
          News
        </h2>
        <ul className="space-y-4">
          {news.map((item, index) => (
            <li key={index} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
              <span className="shrink-0 sm:w-28 text-sm text-text-secondary">{item.date}</span>
              <div className={proseClass}>{item.content}</div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

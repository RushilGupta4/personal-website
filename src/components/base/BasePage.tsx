import { Metadata } from 'next';
import { baseUrl } from '@/lib/constants';
import SchemaData from '@/components/SchemaData';

interface BasePageProps {
  title: string;
  description: string;
  children: React.ReactNode;
  jsonLd?: Record<string, any>;
}

export function generateMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: baseUrl
    }
  };
}

const BasePage = ({ title, description, children, jsonLd }: BasePageProps): React.JSX.Element => {
  return (
    <div className="min-h-screen">
      {jsonLd && <SchemaData data={jsonLd} />}

      <div className="py-8 md:py-12">
        <div className="mb-8 md:mb-10 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-semibold leading-tight text-text-primary">{title}</h1>
          {description && <p className="mt-3 text-base md:text-lg leading-relaxed text-text-secondary">{description}</p>}
        </div>

        <div className="animate-slide-up">{children}</div>
      </div>
    </div>
  );
};

export default BasePage;

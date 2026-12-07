import type { Metadata } from 'next';
import Link from 'next/link';
import TokenPlayground from '@/components/lab/TokenPlayground';
import RssReaderDemo from '@/components/lab/RssReaderDemo';
import { safeFetch } from '@/sanity/lib/client';
import { labQuery } from '@/sanity/lib/queries';

export async function generateMetadata(): Promise<Metadata> {
  const lab = await safeFetch<any>(labQuery);
  return {
    title: lab?.metaTitle ?? 'Lab — Jeroen van Ginneken',
    description: lab?.metaDescription,
  };
}

function ExperimentHeader({ id, experiment }: { id: string; experiment: any }) {
  const tags: string[] = experiment?.tags ?? [];
  return (
    <header>
      {experiment?.title && <h2 id={id} className="lab-experiment-title">{experiment.title}</h2>}
      {experiment?.description && <p className="lab-experiment-desc">{experiment.description}</p>}
      {tags.length > 0 && (
        <ul className="chip-list">
          {tags.map((t) => <li key={t}><pastis-tag size="sm">{t}</pastis-tag></li>)}
        </ul>
      )}
    </header>
  );
}

export default async function LabPage() {
  const lab = await safeFetch<any>(labQuery);

  return (
    <div className="prose">
      <Link href="/" className="project-back-link">← Home</Link>
      {lab?.eyebrow && <p className="system-eyebrow">{lab.eyebrow}</p>}
      {lab?.heading && <h1>{lab.heading}</h1>}
      {lab?.intro && <p>{lab.intro}</p>}

      <section id="tokens" className="lab-full-experiment" aria-labelledby="tokens-heading">
        <ExperimentHeader id="tokens-heading" experiment={lab?.playground} />
        <TokenPlayground />
      </section>

      <section id="rss-reader" className="lab-full-experiment" aria-labelledby="rss-reader-heading">
        <ExperimentHeader id="rss-reader-heading" experiment={lab?.rssReader} />
        <RssReaderDemo />
      </section>
    </div>
  );
}

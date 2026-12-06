import type { Metadata } from 'next';
import Image from 'next/image';
import { PortableText } from '@portabletext/react';
import { safeFetch } from '@/sanity/lib/client';
import { aboutQuery, siteSettingsQuery } from '@/sanity/lib/queries';
import { urlForImage, urlForImageCrop } from '@/sanity/lib/image';
import { ScrollTheme } from '@/components/ScrollTheme';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { BackPill } from '@/components/BackPill';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await safeFetch<any>(siteSettingsQuery);
  return {
    title: settings?.aboutPageTitle || 'About — Jeroen van Ginneken',
    description: settings?.aboutPageDescription,
  };
}

// Sanity asset refs encode the original size: image-<id>-<width>x<height>-<ext>
function imageSize(image: any): { width: number; height: number } {
  const match = /-(\d+)x(\d+)-/.exec(image?.asset?._ref ?? '');
  return match ? { width: Number(match[1]), height: Number(match[2]) } : { width: 1600, height: 1200 };
}

// One photo keeps its own shape. Three photos form a block: the first on the left as a portrait
// (its own shape, or cropped to 3:4 around its hotspot if it's landscape), the other two stacked
// beside it at half its height. Otherwise photos are cropped to one shape so every row lines up:
// 4:3 in two columns for 2 or 4 photos, square in three columns.
function StoryImages({ images }: { images?: any[] }) {
  const items = (images ?? []).filter((item) => item?.image?.asset);
  if (items.length === 0) return null;

  if (items.length === 3) {
    const [first, ...rest] = items;
    const natural = imageSize(first.image);
    const isPortrait = natural.height > natural.width;
    const lead = isPortrait ? natural : { width: 900, height: 1200 };
    const leadSrc = isPortrait ? urlForImage(first.image) : urlForImageCrop(first.image, lead.width, lead.height);
    return (
      <div className="about-story-images is-feature">
        <figure>
          <Image src={leadSrc!} alt={first.alt ?? ''} {...lead} sizes="(max-width: 640px) 100vw, 430px" />
          {first.caption && <figcaption>{first.caption}</figcaption>}
        </figure>
        {rest.map((item) => (
          <figure key={item._key}>
            <Image src={urlForImageCrop(item.image, 1200, 800)!} alt={item.alt ?? ''} fill sizes="(max-width: 640px) 100vw, 430px" />
            {item.caption && <figcaption>{item.caption}</figcaption>}
          </figure>
        ))}
      </div>
    );
  }

  if (items.length === 1) {
    const [item] = items;
    return (
      <div className="about-story-images">
        <figure>
          <Image src={urlForImage(item.image)!} alt={item.alt ?? ''} {...imageSize(item.image)} sizes="(max-width: 900px) 100vw, 860px" />
          {item.caption && <figcaption>{item.caption}</figcaption>}
        </figure>
      </div>
    );
  }

  const columns = items.length === 2 || items.length === 4 ? 2 : 3;
  const size = columns === 2 ? { width: 1200, height: 900 } : { width: 900, height: 900 };
  return (
    <div className={`about-story-images is-grid cols-${columns}`}>
      {items.map((item) => (
        <figure key={item._key}>
          <Image
            src={urlForImageCrop(item.image, size.width, size.height)!}
            alt={item.alt ?? ''}
            {...size}
            sizes={`(max-width: 640px) 100vw, ${Math.round(860 / columns)}px`}
          />
          {item.caption && <figcaption>{item.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

export default async function AboutPage() {
  const [about, settings] = await Promise.all([
    safeFetch<any>(aboutQuery),
    safeFetch<any>(siteSettingsQuery),
  ]);

  // A section shows once it has a heading and some text or photos
  const sections: any[] = (Array.isArray(about?.sections) ? about.sections : [])
    .filter((s: any) => s?.heading && (s.body?.length || s.images?.length));
  const profileImageUrl = urlForImageCrop(about?.profileImage, 1800, 1350);
  const email = about?.email ?? settings?.contactEmail;

  return (
    <div className="hp">
      <ScrollTheme />

      <div className="about-back">
        <BackPill label={settings?.projectBackLinkLabel} />
      </div>

      {/* Hero */}
      <section className="hp-hero about-hero" data-scroll-theme="light">
        <div className="about-hero-text">
          {about?.headline && (
            <pastis-statement eyebrow={about?.eyebrow} size="md">
              <h1>{about.headline}</h1>
            </pastis-statement>
          )}
          <div className="hp-bio">
            {Array.isArray(about?.intro)
              ? <PortableText value={about.intro} />
              : about?.intro && <p>{about.intro}</p>}
          </div>
          {(email || settings?.cvUrl) && (
            // VIBE-KILLER GAP: no button group in Pastis; layout-only rule in globals.css
            <div className="hp-cta-row">
              {email && <CopyEmailButton email={email} />}
              {settings?.cvUrl && (
                <pastis-button variant="ghost" href={settings.cvUrl} target="_blank">
                  Download CV <span aria-hidden="true">↓</span>
                </pastis-button>
              )}
            </div>
          )}
        </div>
        {profileImageUrl && (
          <Image
            src={profileImageUrl}
            alt=""
            width={1800}
            height={1350}
            sizes="(max-width: 900px) 100vw, 860px"
            className="about-hero-image"
            priority
          />
        )}
      </section>

      {sections.map((section) => (
        <section
          key={section._key}
          className={section.style === 'panel' ? 'hp-section about-story-panel' : 'hp-section'}
          aria-labelledby={`section-${section._key}`}
        >
          <h2 id={`section-${section._key}`} className="about-story-heading">{section.heading}</h2>
          {Array.isArray(section.body) && section.body.length > 0 && (
            <div className="hp-bio about-story-body">
              <PortableText value={section.body} />
            </div>
          )}
          <StoryImages images={section.images} />
        </section>
      ))}
    </div>
  );
}

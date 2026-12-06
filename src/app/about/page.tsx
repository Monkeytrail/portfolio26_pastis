import type { Metadata } from 'next';
import Image from 'next/image';
import { PortableText } from '@portabletext/react';
import { safeFetch } from '@/sanity/lib/client';
import { aboutQuery, siteSettingsQuery } from '@/sanity/lib/queries';
import { urlForImage } from '@/sanity/lib/image';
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

export default async function AboutPage() {
  const [about, settings] = await Promise.all([
    safeFetch<any>(aboutQuery),
    safeFetch<any>(siteSettingsQuery),
  ]);

  const experience: any[] = Array.isArray(about?.experience) ? about.experience : [];
  const education: any[] = Array.isArray(about?.education) ? about.education : [];
  const profileImageUrl = about?.profileImage ? urlForImage(about.profileImage) : null;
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
            width={800}
            height={800}
            sizes="(max-width: 768px) 100vw, 400px"
            className="about-portrait"
            priority
          />
        )}
      </section>

      {/* Experience */}
      {experience.length > 0 && (
        <section className="hp-section" data-scroll-theme="dark" aria-labelledby="experience-heading">
          <h2 id="experience-heading" className="hp-section-label">
            {about?.experienceSectionLabel ?? 'Experience'}
          </h2>
          <ul className="hp-exp">
            {experience.map((item: any, i: number) => (
              <li key={item._key ?? i} className="hp-exp-row">
                <span className="hp-exp-company">{item.company}</span>
                <span className="hp-exp-desc">
                  <span className="about-row-title">
                    {item.role}{item.period ? ` · ${item.period}` : ''}
                  </span>
                  {item.description && <span className="about-row-note">{item.description}</span>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="hp-section" data-scroll-theme="dark" aria-labelledby="education-heading">
          <h2 id="education-heading" className="hp-section-label">
            {about?.educationSectionLabel ?? 'Education'}
          </h2>
          <ul className="hp-exp">
            {education.map((item: any, i: number) => (
              <li key={item._key ?? i} className="hp-exp-row">
                <span className="hp-exp-company">{item.school}</span>
                <span className="hp-exp-desc">
                  <span className="about-row-title">
                    {item.degree}{item.year ? ` · ${item.year}` : ''}
                  </span>
                  {item.note && <span className="about-row-note">{item.note}</span>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

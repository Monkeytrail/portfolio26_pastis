export const projectsQuery = `*[_type == "project" && featured == true] | order(year desc) {
  _id, title, slug { current }, shortDescription, description, year, client, coverImage, coverImageLight, tags
}`;

export const allProjectsQuery = `*[_type == "project"] | order(order asc) {
  _id, title, slug { current }, shortDescription, description, year, client, coverImage, tags
}`;

export const projectBySlugQuery = `*[_type == "project" && slug.current == $slug][0] {
  _id, title, slug { current }, shortDescription, description, screenshotNote, client, year, coverImage, links,
  detailedContent[] {
    ...,
    image { ..., "filename": asset->originalFilename },
    images[] { ..., "filename": asset->originalFilename }
  },
  summaryBox, testimonial
}`;

export const projectSlugsQuery = `*[_type == "project"]{ "slug": slug.current }`;

export const aboutQuery = `*[_type == "about"][0] {
  eyebrow, headline, subheadline, profileImage, intro, getInTouchLabel,
  sections[]{ _key, heading, body, style, images[]{ _key, alt, caption, image } },
  skills, whatILove, skillCards,
  skillsSectionLabel, skillsSectionHeading, skillsSectionSubheading,
  experienceSectionLabel, experienceSectionHeading, experienceSectionSubheading, experience,
  educationSectionLabel, educationSectionHeading, education,
  contactSectionLabel, contactSectionHeading, quote, email, linkedinUrl
}`;

export const siteSettingsQuery = `*[_type == "siteSettings"][0] {
  siteTitle, siteDescription, logo, brand,
  heroHeadline, heroEyebrow, heroSubheadline, homeHeroCtaLabel, homeAboutCtaLabel,
  workSectionLabel, workSectionHeading, workSectionSubheading,
  aboutPageTitle, aboutPageDescription,
  projectBackLinkLabel,
  contactEmail, footerTagline, footerCopyright, socialLinks,
  proofItems, cvUrl
}`;

export const labQuery = `*[_type == "lab"][0] {
  metaTitle, metaDescription, eyebrow, heading, intro,
  playground { title, description, homeDescription, tags },
  rssReader { title, description, homeDescription, tags }
}`;

import { createClient } from '@sanity/client';

const token = process.env.SANITY_API_TOKEN;
if (!token) {
  console.error('Missing SANITY_API_TOKEN. Run: node --env-file=.env.local scripts/upload-lab.mjs');
  process.exit(1);
}

const client = createClient({
  projectId: 'p1xxvps4',
  dataset: 'production',
  apiVersion: '2024-01-01',
  token,
  useCdn: false,
});

const lab = {
  _id: 'lab',
  _type: 'lab',
  metaTitle: 'Lab — Jeroen van Ginneken',
  metaDescription: 'Interactive experiments with design tokens and web components, built on the Pastis design system.',
  eyebrow: 'Lab',
  heading: 'Experiments',
  intro: 'Interactive tools built on the Pastis design system — prototypes built in code.',
  playground: {
    title: 'Pastis Design System Playground',
    description:
      "Pastis is the design system behind all my development work, including this website and the RSS reader below. It's named after my dog, a dachshund called Pastis. Its tokens, theming and Lit web components live in one repo and ship as a single bundle, so every project pulls from the same source. Change a handful of tokens here and every Pastis component follows. The label colour on the accent is picked by contrast, not by hand.",
    homeDescription:
      "Pastis is the design system behind all my development work, including this website and the RSS reader. It's named after my dog, a dachshund called Pastis. Change the accent and every Pastis component follows live.",
    tags: ['Design tokens', 'Web components', 'Theming'],
  },
  rssReader: {
    title: 'RSS Reader',
    description:
      "I built my own RSS reader because I wanted a clean, minimal one with exactly the features I need and nothing more. It's built in Astro and styled with Pastis tokens. It pulls feeds at build time, suggests new sources from Hacker News, Lobsters and dev.to, and keeps read and saved state local-first. The real app is private, so this demo rebuilds its core flow from Pastis components with sample articles.",
    homeDescription:
      'I built my own RSS reader because I wanted a clean, minimal one with exactly the features I need and nothing more. This demo rebuilds it from Pastis components. Filter, save and read.',
    tags: ['Astro', 'Design system', 'Offline-first'],
  },
};

const result = await client.createIfNotExists(lab);
console.log(result._rev ? `Lab document ready (${result._id}).` : 'Done.');

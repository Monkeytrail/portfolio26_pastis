import { defineType, defineField } from 'sanity';

const experimentFields = [
  defineField({ name: 'title', title: 'Title', type: 'string' }),
  defineField({
    name: 'description',
    title: 'Description',
    type: 'text',
    rows: 5,
    description: 'Shown on the /lab page',
  }),
  defineField({
    name: 'homeDescription',
    title: 'Homepage Description',
    type: 'text',
    rows: 3,
    description: 'Shorter version shown in the Lab section on the homepage',
  }),
  defineField({
    name: 'tags',
    title: 'Tags',
    type: 'array',
    of: [{ type: 'string' }],
    description: 'Shown on the /lab page',
  }),
];

export const lab = defineType({
  name: 'lab',
  title: 'Lab',
  type: 'document',
  fields: [
    defineField({ name: 'metaTitle', title: 'Meta Title', type: 'string' }),
    defineField({ name: 'metaDescription', title: 'Meta Description', type: 'text', rows: 2 }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', description: 'Small label above the heading (e.g. "Lab")' }),
    defineField({ name: 'heading', title: 'Heading', type: 'string' }),
    defineField({ name: 'intro', title: 'Intro', type: 'text', rows: 3 }),
    defineField({
      name: 'playground',
      title: 'Experiment — Design System Playground',
      type: 'object',
      fields: experimentFields,
    }),
    defineField({
      name: 'rssReader',
      title: 'Experiment — RSS Reader',
      type: 'object',
      fields: experimentFields,
    }),
  ],
  preview: { prepare: () => ({ title: 'Lab' }) },
});

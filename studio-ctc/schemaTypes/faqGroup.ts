import {defineField, defineType} from 'sanity'

// Must match FAQ_GROUPS in content/site.ts: a group published here replaces that page's local list.
const GROUPS = ['home', 'getting-started', 'tests', 'ctc-score', 'billing', 'colleges']

export const faqGroup = defineType({
  name: 'faqGroup',
  title: 'FAQ group',
  type: 'document',
  fields: [
    defineField({
      name: 'group',
      type: 'string',
      options: {list: GROUPS},
      validation: (r) => r.required(),
      description: 'Which FAQ list this replaces on the site. Use one document per group.',
    }),
    defineField({name: 'items', title: 'Questions', type: 'array', of: [{type: 'faqItem'}]}),
  ],
  preview: {select: {title: 'group', items: 'items'}, prepare: ({title, items}) => ({title, subtitle: `${items?.length ?? 0} questions`})},
})

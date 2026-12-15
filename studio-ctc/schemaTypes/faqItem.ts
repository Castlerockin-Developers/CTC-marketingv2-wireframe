import {defineField, defineType} from 'sanity'

/** One question and answer, shared by FAQ groups, guides and contests. */
export const faqItem = defineType({
  name: 'faqItem',
  title: 'Question',
  type: 'object',
  fields: [
    defineField({name: 'question', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'answer', type: 'text', rows: 3, validation: (r) => r.required()}),
  ],
  preview: {select: {title: 'question', subtitle: 'answer'}},
})

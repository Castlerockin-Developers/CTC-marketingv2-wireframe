import {defineField, defineType} from 'sanity'

export const contest = defineType({
  name: 'contest',
  title: 'Contest',
  type: 'document',
  fields: [
    defineField({name: 'name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'slug', type: 'slug', options: {source: 'name'}, validation: (r) => r.required()}),
    defineField({name: 'startsAt', title: 'Starts at', type: 'datetime', validation: (r) => r.required()}),
    defineField({name: 'minutes', title: 'Duration (minutes)', type: 'number', initialValue: 90}),
    defineField({name: 'deadline', title: 'Registration deadline', type: 'date'}),
    defineField({name: 'resultsOn', title: 'Results announced on', type: 'date'}),
    defineField({name: 'format', type: 'string'}),
    defineField({name: 'eligibility', type: 'string'}),
    defineField({name: 'languages', type: 'string'}),
    defineField({name: 'eliteRanks', title: 'Elite tier ranks', type: 'string'}),
    defineField({name: 'growthRanks', title: 'Growth tier ranks', type: 'string'}),
    defineField({
      name: 'banner',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Alt text', type: 'string'})],
    }),
    defineField({
      name: 'results',
      title: 'Results (top ranks)',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'result',
          fields: [
            defineField({name: 'rank', type: 'number'}),
            defineField({name: 'participant', type: 'string', description: 'Masked, e.g. PRI****YA'}),
            defineField({name: 'college', type: 'string'}),
            defineField({name: 'points', type: 'number'}),
          ],
          preview: {select: {rank: 'rank', p: 'participant', pts: 'points'}, prepare: ({rank, p, pts}) => ({title: `#${rank} ${p ?? ''}`, subtitle: `${pts ?? ''} points`})},
        },
      ],
    }),
    defineField({name: 'faq', title: 'FAQ', type: 'array', of: [{type: 'faqItem'}]}),
  ],
  orderings: [{title: 'Newest first', name: 'startsDesc', by: [{field: 'startsAt', direction: 'desc'}]}],
  preview: {select: {title: 'name', subtitle: 'startsAt', media: 'banner'}},
})

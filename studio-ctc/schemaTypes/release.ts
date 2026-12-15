import {defineField, defineType} from 'sanity'

const list = (name: string, title: string) => defineField({name, title, type: 'array', of: [{type: 'string'}]})

export const release = defineType({
  name: 'release',
  title: 'Desktop app release',
  type: 'document',
  fields: [
    defineField({name: 'version', type: 'string', validation: (r) => r.required(), description: 'e.g. 1.4.17'}),
    defineField({name: 'date', type: 'date', validation: (r) => r.required()}),
    defineField({name: 'summary', type: 'string'}),
    list('students', 'For students'),
    list('colleges', 'For colleges'),
    list('fixes', 'Fixes'),
  ],
  orderings: [{title: 'Newest first', name: 'dateDesc', by: [{field: 'date', direction: 'desc'}]}],
  preview: {select: {title: 'version', subtitle: 'date'}},
})

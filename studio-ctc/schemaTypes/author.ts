import {defineField, defineType} from 'sanity'

/** A guide writer. Guides pick one in their Author field; editing it here updates every guide they wrote. */
export const author = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  fields: [
    defineField({name: 'name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'role', type: 'string', description: 'e.g. Placement trainer, Software engineer at …'}),
    defineField({name: 'photo', type: 'image', options: {hotspot: true}, description: 'Square, at least 200 × 200 px.'}),
    defineField({name: 'bio', type: 'text', rows: 3, description: 'One or two sentences on why they know this subject.'}),
    defineField({name: 'linkedin', title: 'LinkedIn URL', type: 'url'}),
  ],
  preview: {select: {title: 'name', subtitle: 'role', media: 'photo'}},
})

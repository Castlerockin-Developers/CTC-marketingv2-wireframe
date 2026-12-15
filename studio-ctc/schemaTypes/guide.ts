import {defineArrayMember, defineField, defineType} from 'sanity'

export const guide = defineType({
  name: 'guide',
  title: 'Guide',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (r) => r.required(),
      description: 'Using the slug of a guide already on the site replaces that guide.',
    }),
    defineField({name: 'seoTitle', title: 'SEO title', type: 'string', description: 'Browser tab and Google title. Defaults to the title.'}),
    defineField({name: 'summary', type: 'text', rows: 3}),
    defineField({name: 'category', type: 'string', description: 'e.g. Aptitude, Coding, Company guides'}),
    defineField({name: 'readMinutes', title: 'Read time (minutes)', type: 'number', initialValue: 5}),
    defineField({
      name: 'cover',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Alt text', type: 'string'})],
    }),
    defineField({name: 'updatedAt', title: 'Last updated', type: 'datetime'}),
    defineField({name: 'comingSoon', title: 'Coming soon', type: 'boolean', description: 'Shows the card as "Coming soon". A guide without a body is also shown that way.'}),
    defineField({
      name: 'body',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Normal', value: 'normal'},
            {title: 'Heading (in table of contents)', value: 'h2'},
            {title: 'Subheading', value: 'h3'},
          ],
          marks: {
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  defineField({
                    name: 'href',
                    type: 'url',
                    // The site also accepts its own paths such as /pricing/ and #anchors.
                    validation: (r) => r.uri({allowRelative: true, scheme: ['http', 'https', 'mailto']}),
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: 'image',
          fields: [defineField({name: 'alt', title: 'Alt text', type: 'string'})],
        }),
      ],
    }),
    defineField({
      name: 'cta',
      title: 'Call to action box',
      type: 'object',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'heading', type: 'string'}),
        defineField({name: 'text', type: 'string'}),
        defineField({name: 'buttonLabel', type: 'string'}),
        defineField({name: 'buttonUrl', type: 'string', description: 'Site path (/pricing/) or full URL. Defaults to signup.'}),
      ],
    }),
    defineField({name: 'faq', title: 'FAQ', type: 'array', of: [{type: 'faqItem'}]}),
  ],
  preview: {select: {title: 'title', subtitle: 'category', media: 'cover'}},
})

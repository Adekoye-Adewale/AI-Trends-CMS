import {defineField, defineType} from 'sanity'

export const richTextSection = defineType({
  name: 'richTextSection',
  title: 'Rich Text Section',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Heading (Optional)',
      type: 'string',
    }),
    defineField({
      name: 'lastUpdated',
      title: 'Last Updated Date (Optional)',
      type: 'date',
      description: 'Useful for Privacy Policy and Legal Notice pages.',
    }),
    defineField({
      name: 'body',
      title: 'Content',
      type: 'portableText',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({title}) {
      return {
        title: title || 'Rich Text Section',
        subtitle: 'Rich Text / Legal Content',
      }
    },
  },
})

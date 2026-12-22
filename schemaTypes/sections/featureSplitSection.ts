import {defineArrayMember, defineField, defineType} from 'sanity'

export const featureSplitSection = defineType({
  name: 'featureSplitSection',
  title: 'Feature Split Section',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow Label',
      type: 'string',
    }),
    defineField({
      name: 'title',
      title: 'Heading',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'image',
      title: 'Section Image',
      type: 'mediaImage',
    }),
    defineField({
      name: 'imagePosition',
      title: 'Image Position',
      type: 'string',
      initialValue: 'right',
      options: {
        list: [
          {title: 'Right', value: 'right'},
          {title: 'Left', value: 'left'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'theme',
      title: 'Background Theme',
      type: 'string',
      initialValue: 'light',
      options: {
        list: [
          {title: 'White (Light)', value: 'light'},
          {title: 'Surface Tint (#F3F5F7)', value: 'surface'},
          {title: 'Dark Navy (#001321)', value: 'dark'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'cta',
      title: 'Action Buttons',
      type: 'array',
      of: [defineArrayMember({type: 'ctaLink'})],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
    prepare({title, media}) {
      return {
        title: title || 'Feature Split Section',
        subtitle: 'Feature Split',
        media,
      }
    },
  },
})

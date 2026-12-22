import {defineArrayMember, defineField, defineType} from 'sanity'

export const ctaBannerSection = defineType({
  name: 'ctaBannerSection',
  title: 'CTA Banner Section',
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
      rows: 3,
    }),
    defineField({
      name: 'secondaryDescription',
      title: 'Secondary Note',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'contactEmail',
      title: 'Contact Email (Optional)',
      type: 'string',
      description: 'Displayed for partnership or program inquiries (e.g. partnerships@thrivvrs.com).',
    }),
    defineField({
      name: 'theme',
      title: 'Background Theme',
      type: 'string',
      initialValue: 'light-blue',
      options: {
        list: [
          {title: 'Light Blue Tint (e.g. Two Practices)', value: 'light-blue'},
          {title: 'Dark Navy (#001321, e.g. Not Sure Where to Start)', value: 'dark'},
          {title: 'White (Light)', value: 'light'},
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
      subtitle: 'theme',
    },
    prepare({title, subtitle}) {
      return {
        title: title || 'CTA Banner',
        subtitle: `CTA Banner (${subtitle || 'light-blue'})`,
      }
    },
  },
})

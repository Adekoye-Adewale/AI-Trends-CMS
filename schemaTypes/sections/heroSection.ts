import {defineArrayMember, defineField, defineType} from 'sanity'

export const heroSection = defineType({
  name: 'heroSection',
  title: 'Hero Section',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow Label',
      type: 'string',
      description: 'Optional short label above the headline (e.g. "A Thrivvrs Public Benefit Program").',
    }),
    defineField({
      name: 'title',
      title: 'Headline',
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
      title: 'Secondary Description',
      type: 'text',
      rows: 3,
      description: 'Optional second paragraph below the main description.',
    }),
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      initialValue: 'split',
      options: {
        list: [
          {title: 'Split (Text + Framed Image)', value: 'split'},
          {title: 'Centered', value: 'centered'},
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
          {title: 'Light Blue (#97E4FF / Tint)', value: 'light-blue'},
          {title: 'Dark Navy (#001321)', value: 'dark'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'cta',
      title: 'Call-to-Action Buttons',
      type: 'array',
      of: [defineArrayMember({type: 'ctaLink'})],
    }),
    defineField({
      name: 'image',
      title: 'Hero Image',
      type: 'mediaImage',
    }),
    defineField({
      name: 'backgroundMedia',
      title: 'Background Media (Optional)',
      type: 'file',
      description: 'Optional background SVG, pattern, or video.',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'layout',
      media: 'image',
    },
    prepare({title, subtitle, media}) {
      return {
        title: title || 'Hero Section',
        subtitle: `Hero (${subtitle || 'split'})`,
        media,
      }
    },
  },
})

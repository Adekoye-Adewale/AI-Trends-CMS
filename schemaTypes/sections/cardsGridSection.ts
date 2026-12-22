import {defineArrayMember, defineField, defineType} from 'sanity'

export const cardsGridSection = defineType({
  name: 'cardsGridSection',
  title: 'Cards / Steps Grid Section',
  type: 'object',
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Eyebrow Label',
      type: 'string',
    }),
    defineField({
      name: 'title',
      title: 'Section Heading',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Section Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'columns',
      title: 'Columns on Desktop',
      type: 'number',
      initialValue: 3,
      options: {
        list: [
          {title: '2 Columns', value: 2},
          {title: '3 Columns', value: 3},
          {title: '4 Columns', value: 4},
        ],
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
      name: 'cards',
      title: 'Cards',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'cardItem',
          title: 'Card',
          fields: [
            defineField({
              name: 'badge',
              title: 'Badge / Step Number',
              type: 'string',
              description: 'Optional step indicator (e.g. "01", "Learn", "Free").',
            }),
            defineField({
              name: 'iconName',
              title: 'Lucide Icon Name',
              type: 'string',
              description: 'Optional Lucide icon identifier (e.g. "Banknote", "Compass", "Sparkles").',
            }),
            defineField({
              name: 'title',
              title: 'Card Title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'description',
              title: 'Card Description',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'image',
              title: 'Card Image (Optional)',
              type: 'mediaImage',
            }),
            defineField({
              name: 'cta',
              title: 'Card CTA (Optional)',
              type: 'ctaLink',
            }),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'badge',
              media: 'image',
            },
          },
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      cards: 'cards',
    },
    prepare({title, cards}) {
      const count = Array.isArray(cards) ? cards.length : 0
      return {
        title: title || 'Cards Grid',
        subtitle: `Cards Grid (${count} item${count === 1 ? '' : 's'})`,
      }
    },
  },
})

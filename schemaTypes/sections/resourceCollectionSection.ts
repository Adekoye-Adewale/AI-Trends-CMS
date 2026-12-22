import {defineArrayMember, defineField, defineType} from 'sanity'

export const resourceCollectionSection = defineType({
  name: 'resourceCollectionSection',
  title: 'Resource Collection Section',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Section Heading',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Section Description',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'filterTier',
      title: 'Filter by Access Tier',
      type: 'string',
      initialValue: 'all',
      options: {
        list: [
          {title: 'All Resources', value: 'all'},
          {title: 'Free Only', value: 'free'},
          {title: 'Paid Only', value: 'paid'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'filterPractice',
      title: 'Filter by Practice Area',
      type: 'string',
      initialValue: 'all',
      options: {
        list: [
          {title: 'All Practices', value: 'all'},
          {title: 'AI Innovation Studio', value: 'ai-innovation-studio'},
          {title: 'Career & Personal Branding', value: 'career-personal-branding'},
        ],
      },
    }),
    defineField({
      name: 'selectedResources',
      title: 'Manually Curated Resources (Optional)',
      type: 'array',
      description: 'Leave empty to automatically list resources matching the filters above.',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'resource'}],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      tier: 'filterTier',
    },
    prepare({title, tier}) {
      return {
        title: title || 'Resource Collection',
        subtitle: `Resources (${tier || 'all'})`,
      }
    },
  },
})

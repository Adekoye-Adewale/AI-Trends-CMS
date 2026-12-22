import {defineField, defineType} from 'sanity'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'authorName',
      title: 'Client Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'authorRole',
      title: 'Role & Company',
      type: 'string',
      description: 'e.g. "CEO & Co-Founder"',
    }),
    defineField({
      name: 'rating',
      title: 'Star Rating',
      type: 'number',
      initialValue: 5,
      validation: (rule) => rule.min(1).max(5).integer(),
    }),
    defineField({
      name: 'image',
      title: 'Client / Feature Photo',
      type: 'mediaImage',
    }),
    defineField({
      name: 'practice',
      title: 'Practice Area',
      type: 'string',
      initialValue: 'general',
      options: {
        list: [
          {title: 'General', value: 'general'},
          {title: 'AI Innovation Studio', value: 'ai-innovation-studio'},
          {title: 'Career & Personal Branding', value: 'career-personal-branding'},
        ],
      },
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'authorName',
      subtitle: 'authorRole',
      media: 'image',
    },
  },
})

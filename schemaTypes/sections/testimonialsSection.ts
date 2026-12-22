import {defineArrayMember, defineField, defineType} from 'sanity'

export const testimonialsSection = defineType({
  name: 'testimonialsSection',
  title: 'Testimonials Section',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Section Heading',
      type: 'string',
      description: 'Optional heading (e.g. "What our clients say").',
    }),
    defineField({
      name: 'description',
      title: 'Section Subheading',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'layout',
      title: 'Display Layout',
      type: 'string',
      initialValue: 'featured',
      options: {
        list: [
          {title: 'Featured Single Testimonial (with photo)', value: 'featured'},
          {title: '3-Column Grid', value: 'grid'},
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'testimonials',
      title: 'Testimonials',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'testimonial'}],
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      layout: 'layout',
    },
    prepare({title, layout}) {
      return {
        title: title || 'Testimonials',
        subtitle: `Testimonials (${layout || 'featured'})`,
      }
    },
  },
})

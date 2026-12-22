import {defineField, defineType} from 'sanity'

export const ctaLink = defineType({
  name: 'ctaLink',
  title: 'CTA Link',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Button Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL or Path',
      type: 'string',
      description: 'Internal route (e.g. /ai-innovation-studio) or external URL (e.g. https://calendar.app.google/...).',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'type',
      title: 'Variant',
      type: 'string',
      initialValue: 'primary',
      options: {
        list: [
          {title: 'Primary (Navy)', value: 'primary'},
          {title: 'Secondary (Light Blue)', value: 'secondary'},
          {title: 'Ghost (Underline + Arrow)', value: 'ghost'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'isExternal',
      title: 'Open in New Tab',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'slug',
    },
  },
})

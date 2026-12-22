import {defineArrayMember, defineField, defineType} from 'sanity'

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Route Slug',
      type: 'slug',
      group: 'content',
      description: 'Matches the Next.js route segment (use "home" for /).',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'routeGroup',
      title: 'App Route Group',
      type: 'string',
      group: 'content',
      initialValue: 'marketing',
      options: {
        list: [
          {title: 'Root (/)', value: 'root'},
          {title: 'Marketing (/(marketing))', value: 'marketing'},
          {title: 'Programs (/(programs))', value: 'programs'},
          {title: 'Resources (/(resources))', value: 'resources'},
          {title: 'Legal (/(legal))', value: 'legal'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featuredImage',
      title: 'Featured Image',
      type: 'mediaImage',
      group: 'content',
      description:
        'Primary image for this page. Used automatically as the OpenGraph (ogImage) share image; falls back to the site default if not set.',
    }),
    defineField({
      name: 'sections',
      title: 'Page Sections',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({type: 'heroSection'}),
        defineArrayMember({type: 'ctaBannerSection'}),
        defineArrayMember({type: 'featureSplitSection'}),
        defineArrayMember({type: 'cardsGridSection'}),
        defineArrayMember({type: 'testimonialsSection'}),
        defineArrayMember({type: 'faqSection'}),
        defineArrayMember({type: 'resourceCollectionSection'}),
        defineArrayMember({type: 'formSection'}),
        defineArrayMember({type: 'richTextSection'}),
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO & Social',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      slug: 'slug.current',
      routeGroup: 'routeGroup',
      media: 'featuredImage',
    },
    prepare({title, slug, routeGroup, media}) {
      const path = slug === 'home' ? '/' : `/${slug || ''}`
      return {
        title: title || 'Untitled Page',
        subtitle: `${path} • (${routeGroup || 'marketing'})`,
        media,
      }
    },
  },
})

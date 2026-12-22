import {defineArrayMember, defineField, defineType} from 'sanity'

export const resource = defineType({
  name: 'resource',
  title: 'Resource',
  type: 'document',
  groups: [
    {name: 'details', title: 'Details', default: true},
    {name: 'delivery', title: 'Access & Delivery'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Resource Title',
      type: 'string',
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'details',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 3,
      group: 'details',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Featured Resource',
      type: 'boolean',
      group: 'details',
      initialValue: false,
    }),
    defineField({
      name: 'accessTier',
      title: 'Access Tier',
      type: 'string',
      group: 'delivery',
      initialValue: 'free',
      options: {
        list: [
          {title: 'Free Resource', value: 'free'},
          {title: 'Paid Resource', value: 'paid'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'priceLabel',
      title: 'Price Label',
      type: 'string',
      group: 'delivery',
      description: 'Optional display label (e.g. "Free", "$19", "₦15,000").',
    }),
    defineField({
      name: 'resourceType',
      title: 'Resource Type',
      type: 'string',
      group: 'details',
      options: {
        list: [
          {title: 'E-Books & Guides', value: 'ebooks-guides'},
          {title: 'Templates & Toolkits', value: 'templates-toolkits'},
          {title: 'Online Courses', value: 'online-courses'},
          {title: 'Learning Paths', value: 'learning-paths'},
          {title: 'Frameworks & Playbooks', value: 'frameworks'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'stage',
      title: 'Adoption Stage',
      type: 'string',
      group: 'details',
      description: 'Matches Thrivvrs resource stages: Learn, Apply, Decide, Advance.',
      options: {
        list: [
          {title: 'Learn', value: 'learn'},
          {title: 'Apply', value: 'apply'},
          {title: 'Decide', value: 'decide'},
          {title: 'Advance', value: 'advance'},
        ],
      },
    }),
    defineField({
      name: 'practice',
      title: 'Practice Area',
      type: 'string',
      group: 'details',
      initialValue: 'ai-innovation-studio',
      options: {
        list: [
          {title: 'AI Innovation Studio', value: 'ai-innovation-studio'},
          {title: 'Career & Personal Branding', value: 'career-personal-branding'},
          {title: 'General / Both Practices', value: 'general'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'categories',
      title: 'Categories',
      type: 'array',
      group: 'details',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'category'}],
        }),
      ],
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Image',
      type: 'mediaImage',
      group: 'details',
    }),
    defineField({
      name: 'downloadFile',
      title: 'Downloadable File (Optional)',
      type: 'file',
      group: 'delivery',
      description: 'Upload PDF, DOCX, ZIP, or template file directly to Sanity.',
    }),
    defineField({
      name: 'externalUrl',
      title: 'External URL (Optional)',
      type: 'url',
      group: 'delivery',
      description: 'External checkout or access URL (e.g. Selar store link).',
    }),
    defineField({
      name: 'ctaLabel',
      title: 'CTA Button Label',
      type: 'string',
      group: 'delivery',
      initialValue: 'Download Now',
    }),
    defineField({
      name: 'requiresEmailGate',
      title: 'Require Newsletter / Email Signup',
      type: 'boolean',
      group: 'delivery',
      initialValue: false,
      description: 'Triggers email capture before download.',
    }),
    defineField({
      name: 'body',
      title: 'Detailed Overview (Optional)',
      type: 'portableText',
      group: 'details',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      group: 'details',
      initialValue: () => new Date().toISOString(),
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
      accessTier: 'accessTier',
      resourceType: 'resourceType',
      media: 'coverImage',
    },
    prepare({title, accessTier, resourceType, media}) {
      const tier = accessTier === 'paid' ? 'Paid' : 'Free'
      return {
        title: title || 'Untitled Resource',
        subtitle: `${tier} • ${resourceType || 'resource'}`,
        media,
      }
    },
  },
})

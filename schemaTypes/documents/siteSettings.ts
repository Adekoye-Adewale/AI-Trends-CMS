import {defineArrayMember, defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    {name: 'general', title: 'General', default: true},
    {name: 'navigation', title: 'Navigation'},
    {name: 'footer', title: 'Footer & Social'},
    {name: 'seo', title: 'Default SEO'},
  ],
  fields: [
    defineField({
      name: 'siteTitle',
      title: 'Site Title',
      type: 'string',
      group: 'general',
      initialValue: 'Thrivvrs | Helping With AI Adoption',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'siteDescription',
      title: 'Site Description',
      type: 'text',
      rows: 3,
      group: 'general',
      initialValue: 'Practical, ROI-Driven AI for Real-World Adoption',
    }),
    defineField({
      name: 'logo',
      title: 'Site Logo',
      type: 'mediaImage',
      group: 'general',
    }),
    defineField({
      name: 'bookingUrl',
      title: 'Default Discovery Call / Booking URL',
      type: 'url',
      group: 'general',
      description: 'e.g. https://calendar.app.google/w5Q6u4Cky53xUEJDA',
    }),
    defineField({
      name: 'mainMenu',
      title: 'Header Main Menu',
      type: 'array',
      group: 'navigation',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'menuItem',
          title: 'Menu Item',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'slug',
              title: 'Path',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'subMenu',
              title: 'Submenu Items',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'subMenuItem',
                  title: 'Submenu Item',
                  fields: [
                    defineField({
                      name: 'label',
                      title: 'Label',
                      type: 'string',
                      validation: (rule) => rule.required(),
                    }),
                    defineField({
                      name: 'slug',
                      title: 'Path',
                      type: 'string',
                      validation: (rule) => rule.required(),
                    }),
                  ],
                }),
              ],
            }),
          ],
          preview: {
            select: {
              title: 'label',
              subtitle: 'slug',
            },
          },
        }),
      ],
    }),
    defineField({
      name: 'footerLinks',
      title: 'Footer Navigation Links',
      type: 'array',
      group: 'footer',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'footerLink',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'slug',
              title: 'Path',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      group: 'footer',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'socialLink',
          fields: [
            defineField({
              name: 'platform',
              title: 'Platform',
              type: 'string',
              options: {
                list: [
                  {title: 'LinkedIn', value: 'linkedin'},
                  {title: 'Instagram', value: 'instagram'},
                  {title: 'X / Twitter', value: 'x'},
                  {title: 'YouTube', value: 'youtube'},
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'Profile URL',
              type: 'url',
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'newsletterHeading',
      title: 'Footer Newsletter Heading',
      type: 'string',
      group: 'footer',
      initialValue: 'Stay informed on practical AI adoption and career development insights.',
    }),
    defineField({
      name: 'copyrightText',
      title: 'Copyright Text',
      type: 'string',
      group: 'footer',
      initialValue: '© 2026 Thrivvrs',
    }),
    defineField({
      name: 'defaultSeo',
      title: 'Default SEO',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Site Settings',
        subtitle: 'Global navigation, branding, footer, and SEO',
      }
    },
  },
})

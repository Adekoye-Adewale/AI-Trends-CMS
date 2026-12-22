import {defineField, defineType} from 'sanity'

export const formSection = defineType({
  name: 'formSection',
  title: 'Form Section',
  type: 'object',
  fields: [
    defineField({
      name: 'formType',
      title: 'Form Type',
      type: 'string',
      initialValue: 'contact',
      options: {
        list: [
          {title: 'Contact Form', value: 'contact'},
          {title: 'Newsletter Subscription', value: 'newsletter'},
          {title: 'Gift of Growth Claim', value: 'gift-of-growth'},
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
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
      name: 'submitLabel',
      title: 'Submit Button Label',
      type: 'string',
      initialValue: 'Submit',
    }),
    defineField({
      name: 'campaignCode',
      title: 'Campaign Code (Optional)',
      type: 'string',
      description: 'Hidden campaign tag for tracking (e.g. GOG26).',
    }),
    defineField({
      name: 'privacyNoticeText',
      title: 'Privacy Notice Copy',
      type: 'string',
    }),
    defineField({
      name: 'privacyNoticeHref',
      title: 'Privacy Notice Link',
      type: 'string',
      description: 'e.g. /privacy-policy or /gift-of-growth-privacy',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      formType: 'formType',
    },
    prepare({title, formType}) {
      return {
        title: title || 'Form Section',
        subtitle: `Form (${formType || 'contact'})`,
      }
    },
  },
})

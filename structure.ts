import type {StructureResolver} from 'sanity/structure'

const SINGLETON_TYPES = new Set(['siteSettings'])

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Thrivvrs CMS')
    .items([
      S.listItem()
        .title('Site Settings')
        .id('siteSettings')
        .child(S.document().schemaType('siteSettings').documentId('siteSettings')),

      S.divider(),

      S.listItem()
        .title('Pages')
        .child(
          S.list()
            .title('Website Pages')
            .items([
              S.listItem()
                .title('All Pages')
                .child(S.documentTypeList('page').title('All Pages')),
              S.divider(),
              S.listItem()
                .title('Home (Root)')
                .child(
                  S.documentList()
                    .title('Home Page')
                    .filter('_type == "page" && routeGroup == "root"'),
                ),
              S.listItem()
                .title('Marketing Pages')
                .child(
                  S.documentList()
                    .title('Marketing Pages')
                    .filter('_type == "page" && routeGroup == "marketing"'),
                ),
              S.listItem()
                .title('Programs Pages')
                .child(
                  S.documentList()
                    .title('Programs Pages')
                    .filter('_type == "page" && routeGroup == "programs"'),
                ),
              S.listItem()
                .title('Resources Pages')
                .child(
                  S.documentList()
                    .title('Resources Pages')
                    .filter('_type == "page" && routeGroup == "resources"'),
                ),
              S.listItem()
                .title('Legal Pages')
                .child(
                  S.documentList()
                    .title('Legal Pages')
                    .filter('_type == "page" && routeGroup == "legal"'),
                ),
            ]),
        ),

      S.divider(),

      S.listItem()
        .title('Blogs & Articles')
        .child(
          S.list()
            .title('Blogs & Articles')
            .items([
              S.listItem()
                .title('All Posts')
                .child(S.documentTypeList('post').title('All Blogs & Articles')),
              S.listItem()
                .title('Articles')
                .child(
                  S.documentList()
                    .title('Articles')
                    .filter('_type == "post" && contentType == "article"'),
                ),
              S.listItem()
                .title('Blog Posts')
                .child(
                  S.documentList()
                    .title('Blog Posts')
                    .filter('_type == "post" && contentType == "blog"'),
                ),
              S.divider(),
              S.documentTypeListItem('author').title('Authors'),
              S.documentTypeListItem('category').title('Categories'),
            ]),
        ),

      S.listItem()
        .title('Resources')
        .child(
          S.list()
            .title('Resources Library')
            .items([
              S.listItem()
                .title('All Resources')
                .child(S.documentTypeList('resource').title('All Resources')),
              S.listItem()
                .title('Free Resources')
                .child(
                  S.documentList()
                    .title('Free Resources')
                    .filter('_type == "resource" && accessTier == "free"'),
                ),
              S.listItem()
                .title('Paid Resources')
                .child(
                  S.documentList()
                    .title('Paid Resources')
                    .filter('_type == "resource" && accessTier == "paid"'),
                ),
            ]),
        ),

      S.divider(),

      S.documentTypeListItem('testimonial').title('Testimonials'),
      S.documentTypeListItem('faqItem').title('FAQs'),

      ...S.documentTypeListItems().filter(
        (item) =>
          !SINGLETON_TYPES.has(item.getId() ?? '') &&
          ![
            'page',
            'post',
            'resource',
            'author',
            'category',
            'testimonial',
            'faqItem',
          ].includes(item.getId() ?? ''),
      ),
    ])

import {author} from './documents/author'
import {category} from './documents/category'
import {faqItem} from './documents/faqItem'
import {page} from './documents/page'
import {post} from './documents/post'
import {resource} from './documents/resource'
import {siteSettings} from './documents/siteSettings'
import {testimonial} from './documents/testimonial'
import {ctaLink} from './objects/ctaLink'
import {mediaImage} from './objects/mediaImage'
import {portableText} from './objects/portableText'
import {seo} from './objects/seo'
import {cardsGridSection} from './sections/cardsGridSection'
import {ctaBannerSection} from './sections/ctaBannerSection'
import {faqSection} from './sections/faqSection'
import {featureSplitSection} from './sections/featureSplitSection'
import {formSection} from './sections/formSection'
import {heroSection} from './sections/heroSection'
import {resourceCollectionSection} from './sections/resourceCollectionSection'
import {richTextSection} from './sections/richTextSection'
import {testimonialsSection} from './sections/testimonialsSection'

export const schemaTypes = [
  // Shared objects
  seo,
  ctaLink,
  mediaImage,
  portableText,

  // Page builder sections
  heroSection,
  ctaBannerSection,
  featureSplitSection,
  cardsGridSection,
  testimonialsSection,
  faqSection,
  resourceCollectionSection,
  formSection,
  richTextSection,

  // Documents
  siteSettings,
  page,
  post,
  resource,
  category,
  author,
  testimonial,
  faqItem,
]

import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const createBaseSchema = () => z.object({
  title: z.string(),
  description: z.string()
})

const createButtonSchema = () => z.object({
  label: z.string(),
  icon: z.string().optional(),
  to: z.string().optional(),
  color: z.enum(['primary', 'neutral', 'success', 'warning', 'error', 'info']).optional(),
  size: z.enum(['xs', 'sm', 'md', 'lg', 'xl']).optional(),
  variant: z.enum(['solid', 'outline', 'subtle', 'soft', 'ghost', 'link']).optional(),
  target: z.enum(['_blank', '_self']).optional()
})

const createImageSchema = () => z.object({
  src: z.string().editor({ input: 'media' }),
  alt: z.string()
})

const createAuthorSchema = () => z.object({
  name: z.string(),
  description: z.string().optional(),
  username: z.string().optional(),
  twitter: z.string().optional(),
  to: z.string().optional(),
  avatar: createImageSchema().optional()
})

const createTestimonialSchema = () => z.object({
  quote: z.string(),
  author: createAuthorSchema()
})

const createSocialLinkSchema = () => z.object({
  label: z.string(),
  href: z.string(),
  brandDomain: z.string().optional(),
  iconMode: z.enum(['brandfetch', 'text']).optional()
})

const createStatSchema = () => z.object({
  value: z.string(),
  label: z.string()
})

const createSkillGroupSchema = () => z.object({
  title: z.string(),
  items: z.array(z.string())
})

const createUpdateItemSchema = () => z.object({
  date: z.string(),
  text: z.string(),
  href: z.string().optional(),
  internal: z.boolean().optional()
})

const createProjectLinkSchema = () => z.object({
  label: z.string(),
  href: z.string(),
  external: z.boolean().optional()
})

const createProjectSchema = () => z.object({
  title: z.string(),
  period: z.string(),
  description: z.string(),
  longDescription: z.string().optional(),
  tags: z.array(z.string()),
  href: z.string(),
  featured: z.boolean(),
  highlights: z.array(z.string()).optional(),
  secondaryLink: createProjectLinkSchema().optional()
})

const createCertificationSchema = () => z.object({
  title: z.string(),
  issuer: z.string(),
  issued: z.string(),
  href: z.string().optional(),
  skills: z.array(z.string()).optional(),
  featured: z.boolean().optional(),
  issuerDomain: z.string().optional()
})

const createNewsSectionSchema = () => z.object({
  heading: z.string(),
  paragraphs: z.array(z.string()).optional(),
  listItems: z.array(z.string()).optional(),
  code: z.object({
    language: z.string(),
    content: z.string()
  }).optional()
})

export default defineContentConfig({
  collections: {
    index: defineCollection({
      type: 'page',
      source: 'index.yml',
      schema: z.object({
        seo: createBaseSchema(),
        title: z.string(),
        description: z.string(),
        hero: createBaseSchema().extend({
          links: z.array(createButtonSchema()),
          images: z.array(createImageSchema())
        }),
        profile: z.object({
          name: z.string(),
          headline: z.string(),
          location: z.string(),
          intro: z.string(),
          resumeHref: z.string(),
          about: z.array(z.string()),
          currentFocus: z.array(z.string()),
          socials: z.array(createSocialLinkSchema()),
          stats: z.array(createStatSchema()),
          skills: z.array(createSkillGroupSchema()),
          updates: z.array(createUpdateItemSchema()),
          certifications: z.array(createCertificationSchema()).optional()
        }),
        projects: z.array(createProjectSchema()),
        testimonials: z.array(createTestimonialSchema()),
        faq: createBaseSchema().extend({
          categories: z.array(
            z.object({
              title: z.string().nonempty(),
              questions: z.array(
                z.object({
                  label: z.string().nonempty(),
                  content: z.string().nonempty()
                })
              )
            })
          )
        }),
        blog: createBaseSchema()
      })
    }),
    news: defineCollection({
      type: 'page',
      source: 'news/*.md',
      schema: z.object({
        title: z.string(),
        date: z.string(),
        summary: z.string(),
        featured: z.boolean(),
        hrefs: z.array(createProjectLinkSchema()),
        contentSections: z.array(createNewsSectionSchema())
      })
    }),
    projects: defineCollection({
      type: 'data',
      source: 'projects/*.yml',
      schema: createProjectSchema()
    })
  }
})

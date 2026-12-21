import hidden from '../data/hiddenBlogSlugs.json'

// Near-duplicate blog posts taken off the site for the AdSense content review.
// They stay in the database; remove a slug here to show that post again.
export const HIDDEN_BLOG_SLUGS: string[] = hidden

export const isHiddenBlogSlug = (slug?: string) => !!slug && HIDDEN_BLOG_SLUGS.includes(slug)

// PostgREST filter value for .not('slug', 'in', ...)
export const HIDDEN_BLOG_SLUGS_FILTER = `(${HIDDEN_BLOG_SLUGS.join(',')})`

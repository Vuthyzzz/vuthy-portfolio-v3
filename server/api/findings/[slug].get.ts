import { findFindingBySlug } from '~~/data/findings'

export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug') ?? ''
  const finding = findFindingBySlug(slug)

  if (!finding) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Finding not found',
      data: {
        status: 'fail',
        code: 'NOT_FOUND',
        message: `No finding matches slug "${slug}"`
      }
    })
  }

  return {
    status: 'success',
    code: 'OK',
    data: finding
  }
})
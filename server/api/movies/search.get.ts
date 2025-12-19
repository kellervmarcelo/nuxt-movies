export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const query = getQuery(event)
  const searchTerm = query.q as string
  const year = query.y as string
  const type = query.type as string

  if (!searchTerm) {
    return { Search: [] }
  }

  const response = await $fetch(`https://www.omdbapi.com/`, {
    params: {
      apiKey: config.omdbApiKey,
      s: searchTerm,
      type: type,
      y: year
    }
  })

  return response
})

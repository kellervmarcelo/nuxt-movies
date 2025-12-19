export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()

  const id = getRouterParam(event, 'id')

  const response = await $fetch('https://www.omdbapi.com', {
    params: {
      apiKey: config.omdbApiKey,
      i: id,
      plot: 'full'
    }
  })

  return response
})

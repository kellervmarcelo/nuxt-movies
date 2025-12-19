import { moveEmitHelpers } from 'typescript'

export const useFavorites = () => {
  const favorites = useState<any[]>('favorites', () => [])

  onMounted(() => {
    const saved = localStorage.getItem('nuxt-movies-favs')
    if (saved) {
      favorites.value = JSON.parse(saved)
    }
  })

  const toggleFavorite = (movie) => {
    const index = favorites.value.findIndex(m => m.imdbID === movie.imdbID)

    if (index !== -1) {
      favorites.value.splice(index, 1)
    } else {
      favorites.value.push({
        imdbID: movie.imdbID,
        Title: movie.Title,
        Poster: movie.Poster,
        Year: movie.Year
      })
    }

    localStorage.setItem('nuxt-movie-favs', JSON.stringify(favorites.value))
  }

  const isFavorite = (imdbID: string) => {
    return favorites.value.some(m => m.imdbID === imdbID)
  }

  return {
    favorites,
    toggleFavorite,
    isFavorite
  }
}

export const useFavorites = () => {
  const supabase = useSupabaseClient()
  const user = useSupabaseUser()

  const favorites = useState<any[]>('favorites', () => [])

  const fetchFavorites = async () => {
    if (!user.value) {
      favorites.value = []
      return
    }

    const { data } = await supabase.from('favorites').select('*')

    console.log(data)

    if (data) favorites.value = data
  }

  watch(user, fetchFavorites, { immediate: true })

  const toggleFavorite = async (movie: any) => {
    if (!user.value) {
      alert('Faça login para favoritar!')
      return navigateTo('/login')
    }

    if (isFavorite(movie.imdbID)) {
      const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('imdbid', movie.imdbid)

      if (error) {
        // Se der erro, reverte a UI (opcional: mostrar toast de erro)
        console.error(error)
        fetchFavorites()
      }
    } else {
      const newFav = {
        imdbid: movie.imdbID,
        title: movie.Title,
        poster: movie.Poster,
        year: movie.Year,
        type: movie.Type
      }

      favorites.value.push(newFav)

      const { error } = await supabase
        .from('favorites')
        .insert(newFav)

      if (error) {
        console.error(error)
        favorites.value.pop() // Reverte se falhar
      }
    }
  }

  const isFavorite = (imdbID: string) => {
    return favorites.value.some(m => m.imdbid === imdbID)
  }

  return {
    favorites,
    toggleFavorite,
    isFavorite,
    user
  }
}

<script setup lang="ts">
const { params: { id } } = useRoute()

const { data: movie, status } = await useFetch(`/api/movies/${id}`)
const { isFavorite, toggleFavorite } = useFavorites()

console.log(movie.value)

useHead({
  title: movie.value?.Title ? `${movie.value.Title} - Detalhes` : 'Carregando... '
})
</script>

<template>
  <UContainer class="py-10">
    <UButton
      to="/"
      icon="i-heroicons-arrow-left"
      variant="ghost"
      class="mb-4"
    >
      Voltar
    </UButton>

    <div v-if="status === 'pending'">
      Carregando...
    </div>

    <div
      v-else-if="movie"
      class="grid md:grid-cols-2 gap-8"
    >
      <img
        :src="movie.Poster"
        class="w-full rounded-xl shadow-lg"
        alt="Poster"
      >

      <div>
        <div class="flex justify-between items-start">
          <h1 class="text-4xl font-bold mb-2">
            {{ movie.Title }}
          </h1>
          <ClientOnly>
            <UButton
              :icon="isFavorite(id) ? 'i-heroicons-heart-solid' : 'i-heroicons-heart'"
              :color="isFavorite(id) ? 'error' : 'neutral'"
              variant="ghost"
              size="xl"
              @click="toggleFavorite(movie)"
            />
          </ClientOnly>
        </div>
        <div class="flex gap-2 mb-4">
          <UBadge color="primary">
            {{ movie.Year }}
          </UBadge>
          <UBadge color="gray">
            {{ movie.Genre }}
          </UBadge>
          <UBadge color="yellow">
            IMDb: {{ movie.imdbRating }}
          </UBadge>
        </div>

        <p class="text-lg leading-relaxed text-gray-700 dark:text-gray-300 mb-6">
          {{ movie.Plot }}
        </p>

        <div class="space-y-2">
          <p><strong>Diretor:</strong> {{ movie.Director }}</p>
          <p><strong>Atores:</strong> {{ movie.Actors }}</p>
        </div>
      </div>
    </div>
  </UContainer>
</template>

<script setup lang="ts">
const { favorites, toggleFavorite } = useFavorites()
</script>

<template>
  <UContainer class="py-10">
    <h1 class="text-3xl font-bold mb-6 flex items-center gap-2">
      <UIcon
        name="i-heroicons-heart-solid"
        class="text-red-500"
      />
      Meus Favoritos
    </h1>

    <div
      v-if="favorites.length === 0"
      class="text-center py-10 text-gray-500"
    >
      <p class="text-xl">
        Ainda não tens filmes favoritos.
      </p>
      <UButton
        to="/"
        class="mt-4"
        color="primary"
      >
        Ir para o Catálogo
      </UButton>
    </div>

    <div
      v-else
      class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      <div
        v-for="movie in favorites"
        :key="movie.imdbID"
      >
        <UCard class="h-full relative">
          <template #header>
            <img
              :src="movie.poster"
              class="w-full h-64 object-cover rounded-t-lg"
            >
            <UButton
              class="absolute top-2 right-2"
              icon="i-heroicons-trash"
              color="error"
              variant="solid"
              size="sm"
              @click="toggleFavorite(movie)"
            />
          </template>

          <h3 class="font-bold truncate">
            {{ movie.title }}
          </h3>

          <template #footer>
            <UButton
              :to="`/movie/${movie.imdbid}`"
              block
              color="neutral"
            >
              Ver Detalhes
            </UButton>
          </template>
        </UCard>
      </div>
    </div>
  </UContainer>
</template>

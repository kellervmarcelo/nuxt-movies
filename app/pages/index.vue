<script setup lang="ts">
const { toggleFavorite, isFavorite } = useFavorites()

const search = ref('')
const selectedYear = ref('')
const selectedType = ref('')

const typeOptions = [
  { label: 'Todos os Tipos', id: 'default' },
  { label: 'Filmes', id: 'movie' },
  { label: 'Séries', id: 'series' },
  { label: 'Episódios', id: 'episode' }
]

const searchTerm = computed(() => {
  return search.value.trim() === '' ? 'movie' : search.value
})

const { data, status } = await useFetch('/api/movies/search', {
  query: { q: searchTerm, y: selectedYear, type: selectedType },
  watch: [searchTerm, selectedType, selectedYear],
  transform: (res: any) => res.Search || [],
  key: 'movie-search'
})

const clearFilters = () => {
  search.value = ''
  selectedYear.value = ''
  selectedType.value = ''
}
</script>

<template>
  <UContainer class="py-10">
    <h1 class="text-3xl font-bold mb-6 text-primary-500">
      Nuxt Movies
    </h1>

    <div class="flex flex-col md:flex-row gap-4 mb-8 bg-gray-50 dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700">
      <div class="flex-1">
        <label class="text-xs font-semibold uppercase text-gray-500 mb-1 block">Pesquisa</label>
        <UInput
          v-model="search"
          icon="i-heroicons-magnifying-glass-20-solid"
          placeholder="Nome do título..."
        >
          <template
            v-if="search !== ''"
            #trailing
          >
            <UButton
              color="neutral"
              variant="link"
              icon="i-heroicons-x-mark-20-solid"
              :padded="false"
              @click="search = ''"
            />
          </template>
        </UInput>
      </div>

      <div class="w-full md:w-48">
        <label class="text-xs font-semibold uppercase text-gray-500 mb-1 block">Tipo</label>
        <USelect
          v-model="selectedType"
          :items="typeOptions"
          value-key="id"
        />
      </div>

      <div class="w-full md:w-32">
        <label class="text-xs font-semibold uppercase text-gray-500 mb-1 block">Ano</label>
        <UInput
          v-model="selectedYear"
          placeholder="Ex: 2023"
          type="number"
        />
      </div>

      <div class="flex items-end">
        <UTooltip text="Limpar todos os filtros">
          <UButton
            icon="i-heroicons-funnel-slash"
            color="neutral"
            variant="soft"
            class="w-full md:w-auto"
            @click="clearFilters"
          />
        </UTooltip>
      </div>
    </div>

    <div class="flex justify-between items-end mb-4 border-b pb-2 dark:border-gray-700">
      <h2 class="text-xl font-semibold text-gray-600 dark:text-gray-300">
        {{ search === '' ? 'Destaques' : `Resultados` }}
        <span
          v-if="selectedYear"
          class="text-sm font-normal text-primary-500 ml-2"
        >do ano {{ selectedYear }}</span>
        <span
          v-if="selectedType"
          class="text-sm font-normal text-primary-500 ml-2"
        >({{ typeOptions.find(t => t.id === selectedType)?.label }})</span>
      </h2>
    </div>
    <div
      v-if="status === 'pending'"
      class="text-center py-10"
    >
      <UIcon
        name="i-heroicons-arrow-path"
        class="animate-spin text-4xl"
      />
    </div>

    <div
      v-else
      class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      <div
        v-for="movie in data"
        :key="movie.imdbID"
      >
        <UCard class="h-full hover:ring-2 hover:ring-primary-500 transition relative group">
          <template #header>
            <ClientOnly>
              <UButton
                class="absolute top-2 right-2 z-10"
                :icon="isFavorite(movie.imdbID) ? 'i-heroicons-heart-solid' : 'i-heroicons-heart'"
                :color="isFavorite(movie.imdbID) ? 'error' : 'neutral'"
                size="sm"
                @click="toggleFavorite(movie)"
              />
            </ClientOnly>
            <img
              :src="movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/300x450?text=Sem+Imagem' "
              alt=""
              class="w-full h-64 object-cover rounded-t-lg"
            >
          </template>

          <h3 class="font-bold text-lg truncate">
            {{ movie.Title }}
          </h3>

          <p class="text-gray-500">
            {{ movie.Year }}
          </p>

          <template #footer>
            <UButton
              :to="`/movie/${movie.imdbID}`"
              block
              color="neutral"
            >
              Ver Detalhes
            </UButton>
          </template>
        </UCard>
      </div>
    </div>

    <div
      v-if="!data?.length && status !== 'pending'"
      class="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg"
    >
      <UIcon
        name="i-heroicons-film"
        class="text-4xl text-gray-400 mb-2"
      />
      <p class="text-gray-500">
        Nenhum título encontrado com esses filtros.
      </p>
      <UButton
        label="Limpar Filtros"
        color="primary"
        variant="link"
        class="mt-2"
        @click="clearFilters"
      />
    </div>
  </UContainer>
</template>

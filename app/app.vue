<script setup>
useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: 'en'
  }
})

const title = 'Nuxt Movies'
const description = 'Uma página de filmes.'

useSeoMeta({
  title,
  description
  // ogTitle: title,
  // ogDescription: description,
  // ogImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  // twitterImage: 'https://ui.nuxt.com/assets/templates/nuxt/starter-light.png',
  // twitterCard: 'summary_large_image'
})

const { user } = useFavorites()
const supabase = useSupabaseClient()

const logout = async () => {
  await supabase.auth.signOut()
}
</script>

<template>
  <UApp>
    <UHeader>
      <template #left>
        <NuxtLink to="/">
          Catálogo
        </NuxtLink>

        <NuxtLink to="/favorites">
          Favoritos
        </NuxtLink>
      </template>

      <template #right>
        <div class="flex gap-3 items-center">
          <template v-if="user">
            <span class="text-sm text-gray-500 hidden md:inline">Olá, {{ user.user_metadata['full_name'] }}</span>
            <UButton
              to="/favorites"
              color="primary"
              variant="soft"
              icon="i-heroicons-heart-solid"
            >
              Meus Favoritos
            </UButton>
            <UButton
              color="gray"
              variant="ghost"
              @click="logout"
            >
              Sair
            </UButton>
          </template>

          <template v-else>
            <UButton
              to="/login"
              color="black"
              icon="i-simple-icons-github"
            >
              Entrar
            </UButton>
          </template>
        </div>
      </template>
    </UHeader>
    <UMain>
      <NuxtPage />
    </UMain>
  </UApp>
</template>

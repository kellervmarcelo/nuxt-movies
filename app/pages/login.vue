<script lang="ts" setup>
const supabase = useSupabaseClient()
const user = useSupabaseUser()

watchEffect(() => {
  if (user.value) {
    navigateTo('/')
  }
})

const login = async () => {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'github',
    options: {
      redirectTo: window.location.origin // go back to site after login
    }
  })

  if (error) console.log(error)
}
</script>

<template>
  <UContainer class="flex flex-col items-center justify-center min-h-screen">
    <UCard class="w-full max-w-sm text-center">
      <template #header>
        <h1 class="text-2xl font-bold">
          Entrar no Nuxt Movies
        </h1>

        <p class="mb-6 text-gray-500">
          Salve sua lista de filmes favoritos
        </p>

        <UButton
          block
          size="xl"
          icon="i-simple-icons-github"
          color="primary"
          @click="login"
        >
          Entrar com Github
        </UButton>

        <UButton
          to="/"
          variant="link"
          color="neutral"
          class="mt-4"
        >
          Voltar para o catálogo
        </UButton>
      </template>
    </UCard>
  </UContainer>
</template>

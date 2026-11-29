<script setup lang="ts">
import { en, pt_br } from '@nuxt/ui/locale'

const colorMode = useColorMode()
const { locale, locales } = useI18n()

const uiLocale = computed(() => locale.value === 'pt' ? pt_br : en)
const color = computed(() => colorMode.value === 'dark' ? '#020618' : 'white')

useHead({
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { key: 'theme-color', name: 'theme-color', content: color }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: computed(() => locales.value.find(l => l.code === locale.value)?.language)
  }
})

useSeoMeta({
  titleTemplate: '%s - Élvis Miranda',
  ogImage: 'https://avatars.githubusercontent.com/u/138946211?v=4',
  twitterImage: 'https://avatars.githubusercontent.com/u/138946211?v=4',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <UApp :locale="uiLocale">
    <NuxtLayout>
      <UMain class="relative">
        <NuxtPage />
      </UMain>
    </NuxtLayout>
  </UApp>
</template>

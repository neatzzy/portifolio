<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps({
  error: {
    type: Object as PropType<NuxtError>,
    required: true
  }
})

const { t, locale, locales } = useI18n()
const localePath = useLocalePath()

useHead({
  htmlAttrs: {
    lang: computed(() => locales.value.find(l => l.code === locale.value)?.language)
  }
})

useSeoMeta({
  title: t('notFoundTitle'),
  description: t('notFoundDescription')
})
</script>

<template>
  <div>
    <AppHeader />

    <UMain>
      <UContainer>
        <UPage>
          <UError
            :error="error"
            :clear="{ to: localePath('/'), label: t('backHome') }"
          />
        </UPage>
      </UContainer>
    </UMain>

    <AppFooter />

    <UToaster />
  </div>
</template>

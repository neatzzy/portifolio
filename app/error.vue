<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps({
  error: {
    type: Object as PropType<NuxtError>,
    required: true
  }
})

const { t, locale, locales } = useI18n()
const localePath = useLocalePath()

const displayError = computed(() => props.error.statusCode === 404
  ? { statusCode: 404, statusMessage: t('notFoundTitle'), message: t('notFoundDescription') }
  : props.error)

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
            :error="displayError"
            :clear="{ to: localePath('/'), label: t('backHome') }"
          />
        </UPage>
      </UContainer>
    </UMain>

    <AppFooter />

    <UToaster />
  </div>
</template>

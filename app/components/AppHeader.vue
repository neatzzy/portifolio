<script setup lang="ts">
const { t, locale, locales } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()

const links = computed(() => [
  { label: t('nav.home'), icon: 'i-lucide-home', to: localePath('/') },
  { label: t('nav.projects'), icon: 'i-lucide-folder', to: localePath('/projects') },
  { label: t('nav.about'), icon: 'i-lucide-user', to: localePath('/about') }
])

const otherLocale = computed(() => locales.value.find(l => l.code !== locale.value)!)
</script>

<template>
  <div class="fixed top-2 sm:top-4 mx-auto left-1/2 transform -translate-x-1/2 z-10">
    <UNavigationMenu
      :items="links"
      variant="link"
      color="neutral"
      class="bg-muted/80 backdrop-blur-sm rounded-full px-2 sm:px-4 border border-muted/50 shadow-lg shadow-neutral-950/5"
      :ui="{
        link: 'px-2 py-1',
        linkLeadingIcon: 'hidden'
      }"
    >
      <template #list-trailing>
        <UButton
          :to="switchLocalePath(otherLocale.code) || localePath('/', otherLocale.code)"
          :label="otherLocale.code.toUpperCase()"
          :aria-label="`${otherLocale.code.toUpperCase()} - ${otherLocale.code === 'en' ? 'English' : 'Português'}`"
          :lang="otherLocale.language"
          :hreflang="otherLocale.language"
          color="neutral"
          variant="ghost"
          size="sm"
        />
        <ColorModeButton />
      </template>
    </UNavigationMenu>
  </div>
</template>

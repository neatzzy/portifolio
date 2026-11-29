<script setup lang="ts">
import type { IndexCollectionItem } from '@nuxt/content'

defineProps<{
  page: IndexCollectionItem
}>()
</script>

<template>
  <UPageSection
    :title="$t('skills')"
    :ui="{
      container: '!pt-0 gap-4 sm:gap-4',
      title: 'text-left text-xl sm:text-xl lg:text-2xl font-medium',
      description: 'mt-2'
    }"
  >
    <template #description>
      <div class="flex flex-col gap-4">
        <div
          v-for="group in page.skills"
          :key="group.title"
          class="flex flex-col gap-2"
        >
          <p class="text-sm text-muted text-left">
            {{ group.title }}
          </p>
          <div class="flex flex-wrap gap-2">
            <UBadge
              v-for="item in group.items"
              :key="item"
              :label="item"
              color="neutral"
              variant="subtle"
              class="max-w-full"
              :ui="{ label: 'whitespace-normal' }"
            />
          </div>
        </div>
      </div>
    </template>
  </UPageSection>
</template>

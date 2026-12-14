<script setup>
const pages = ['care', 'shipping', 'made-to-order', 'contact', 'privacy', 'terms']
definePageMeta({ validate: (route) => ['care', 'shipping', 'made-to-order', 'contact', 'privacy', 'terms'].includes(route.params.info) })
const route = useRoute()
const { t } = useI18n()
const slug = computed(() => pages.find((p) => p === route.params.info))
useHead({ title: () => `${t(`info.${slug.value}.title`)} | OTHOBA` })
</script>

<template>
  <div class="container page-top section">
    <h1>{{ $t(`info.${slug}.title`) }}</h1>
    <p>{{ $t(`info.${slug}.body`) }}</p>
  </div>
</template>

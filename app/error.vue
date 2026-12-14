<script setup>
const props = defineProps({ error: { type: Object, required: true } })
const localePath = useLocalePath()
</script>

<template>
  <div class="container section">
    <Wordmark />
    <h1>{{ props.error.statusCode === 404 ? $t('error.notFound') : $t('error.generic') }}</h1>
    <button class="btn" @click="clearError({ redirect: localePath('/') })">{{ $t('error.home') }}</button>
  </div>
</template>

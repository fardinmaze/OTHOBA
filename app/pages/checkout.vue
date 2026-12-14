<script setup>
const bag = useBagStore()
const localePath = useLocalePath()
const { t } = useI18n()
const { quote, failed } = useBagQuote()
useHead({ title: () => `${t('checkout.title')} | OTHOBA`, meta: [{ name: 'robots', content: 'noindex' }] })
const review = ref(false)
// Contact and delivery details stay in memory only; nothing is sent or stored yet.
const form = reactive({ email: '', phone: '', name: '', address: '', city: '', country: 'Bangladesh' })
</script>

<template>
  <div class="container page-top section narrow">
    <h1>{{ $t('checkout.title') }}</h1>
    <p v-if="!bag.lines.length"><NuxtLink :to="localePath('/collections')">{{ $t('bag.empty') }}</NuxtLink></p>

    <form v-else-if="!review" @submit.prevent="review = true">
      <label class="field"><span>{{ $t('checkout.email') }}</span><input v-model="form.email" type="email" autocomplete="email" required></label>
      <label class="field"><span>{{ $t('checkout.phone') }}</span><input v-model="form.phone" type="tel" autocomplete="tel" required pattern="[0-9+\-\s]{7,20}"></label>
      <label class="field"><span>{{ $t('checkout.name') }}</span><input v-model="form.name" autocomplete="name" required></label>
      <label class="field"><span>{{ $t('checkout.address') }}</span><textarea v-model="form.address" autocomplete="street-address" rows="2" required /></label>
      <label class="field"><span>{{ $t('checkout.city') }}</span><input v-model="form.city" autocomplete="address-level2" required></label>
      <label class="field"><span>{{ $t('checkout.country') }}</span><input v-model="form.country" autocomplete="country-name" required></label>
      <button class="btn">{{ $t('checkout.review') }}</button>
    </form>

    <div v-else>
      <BagLines :quote="quote" />
      <p>{{ form.name }}, {{ form.address }}, {{ form.city }}, {{ form.country }}<br>{{ form.email }} · {{ form.phone }}</p>
      <p v-if="failed" role="alert">{{ $t('bag.failed') }}</p>
      <OrderSummary v-if="quote" :quote="quote" />
      <p role="note">{{ $t('checkout.noPayment') }}</p>
      <button class="btn btn--secondary" @click="review = false">{{ $t('custom.back') }}</button>
      <button class="btn" disabled>{{ $t('checkout.pay') }}</button>
    </div>
  </div>
</template>

<style scoped>
.narrow { max-width: var(--container-text); }
</style>

<script setup>
defineProps({ quote: { type: Object, required: true } })
const { money } = useL()
</script>

<template>
  <dl class="price">
    <dt>{{ $t('bag.total') }}</dt><dd>{{ money(quote.total) }}</dd>
    <dt>{{ $t('bag.shipping') }}</dt><dd>{{ $t('bag.shippingPending') }}</dd>
    <dt>{{ $t('bag.payNow') }}</dt><dd>{{ money(quote.payNow) }}</dd>
    <template v-if="quote.balance">
      <dt>{{ $t('bag.balance') }}</dt><dd>{{ money(quote.balance) }}</dd>
    </template>
  </dl>
</template>

<style scoped>
dl { display: grid; grid-template-columns: 1fr auto; gap: var(--space-2); margin-block: var(--space-8); }
dd { margin: 0; text-align: right; }
</style>

<template>
  <div class="divider"><UiFlower /></div>
</template>

<style scoped>
.divider { display: flex; align-items: center; gap: var(--space-4); color: var(--color-zari); max-width: var(--container-text); margin: 0 auto; padding-inline: var(--gutter); }
.divider::before, .divider::after { content: ''; flex: 1; border-top: var(--rule); }
</style>

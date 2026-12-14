<script setup>
useSmoothScroll()
</script>

<template>
  <SiteHeader />
  <div id="smooth-wrapper">
    <div id="smooth-content">
      <main id="main"><slot /></main>
      <SiteFooter />
    </div>
  </div>
  <ClientOnly><BagDrawer /></ClientOnly>
</template>

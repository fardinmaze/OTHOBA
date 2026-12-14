<template>
  <SiteHeader />
  <main id="main"><slot /></main>
  <SiteFooter />
  <ClientOnly><BagDrawer /></ClientOnly>
</template>

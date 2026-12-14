<template>
  <SiteHeader />
  <main id="main"><slot /></main>
  <ClientOnly><BagDrawer /></ClientOnly>
</template>

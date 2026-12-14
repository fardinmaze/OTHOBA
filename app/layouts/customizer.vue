<template>
  <SiteHeader solid />
  <main id="main"><slot /></main>
  <ClientOnly><BagDrawer /></ClientOnly>
</template>

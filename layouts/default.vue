<script setup>
  import Header from '~/components/Header.vue'
  import Footer from '~/components/Footer.vue'
  import ScrollTop from '~/components/ScrollTop.vue'
</script>

<template>
  <Header />
  <main>
    <div class="container">
      <slot />
    </div>
  </main>
  <ScrollTop />
  <Footer />
</template>

<template>
  <transition name="fade">
    <button v-show="visible" class="scroll-top" @click="scrollToTop">
      ↑
    </button>
  </transition>
</template>

<script setup lang="ts">

  import { ref, onMounted, onUnmounted } from 'vue'

  const visible = ref(false)
  const handleScroll = () => {
    visible.value = window.scrollY > 200
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll)
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })

  const scrollToTop = () => {
    window.scrollTo({ top: 0 })
  }
</script>

<style scoped>

  .fade-enter-active, .fade-leave-active {
    transition: opacity 0.4s ease, transform 0.4s ease;
  }

  .fade-enter-from, .fade-leave-to {
    opacity: 0;
    transform: translateY(8px);
    pointer-events: none;
  }

  .fade-enter-to, .fade-leave-from {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
  }

  .scroll-top {
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: none;
    background-color: #333;
    color: white;
    font-size: 20px;
    cursor: pointer;
  }

  .scroll-top:hover {
    background-color: #555;
  }

</style>

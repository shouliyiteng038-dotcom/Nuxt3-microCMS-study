<template>
  <header class="header">
    <div class="logo">MySite</div>

    <!-- ハンバーガーボタン -->
    <button class="menu-btn" @click="toggleMenu">
      <span :class="{ open: isOpen }"></span>
      <span :class="{ open: isOpen }"></span>
      <span :class="{ open: isOpen }"></span>
    </button>

    <!-- ナビゲーションメニュー -->
    <nav class="nav" :class="{ open: isOpen }">
      <ul>
        <li><NuxtLink to="/">Home</NuxtLink></li>
        <li><NuxtLink to="/about">About</NuxtLink></li>
        <li><NuxtLink to="/blog">Blog</NuxtLink></li>
        <li><NuxtLink to="/contact">Contact</NuxtLink></li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// メニューが開いているかどうかを管理
const isOpen = ref(false)

const toggleMenu = () => {
  isOpen.value = !isOpen.value
}
</script>

<style scoped>
/* レイアウト */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: #222;
  color: white;
  position: relative;
}

.logo {
  font-size: 20px;
  font-weight: bold;
}

/* ボタンの見た目 */
.menu-btn {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 28px;
  height: 22px;
  background: none;
  border: none;
  cursor: pointer;
}

.menu-btn span {
  display: block;
  height: 3px;
  width: 100%;
  background: white;
  border-radius: 2px;
  transition: 0.3s;
}

/* 開いたときのアニメーション */
.menu-btn span.open:nth-child(1) {
  transform: rotate(45deg) translateY(8px);
}
.menu-btn span.open:nth-child(2) {
  opacity: 0;
}
.menu-btn span.open:nth-child(3) {
  transform: rotate(-45deg) translateY(-8px);
}

/* ナビゲーションメニュー */
.nav {
  position: absolute;
  top: 64px;
  right: 0;
  width: 200px;
  background: #333;
  padding: 20px;
  transform: translateX(100%);
  transition: transform 0.3s ease;
}

.nav.open {
  transform: translateX(0);
}

.nav ul {
  list-style: none;
  padding: 0;
}

.nav li {
  margin: 12px 0;
}

.nav a {
  color: white;
  text-decoration: none;
  font-size: 16px;
}
</style>

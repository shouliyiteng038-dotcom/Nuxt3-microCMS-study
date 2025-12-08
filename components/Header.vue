<template>
  <header id="header" class="header">
    <NuxtLink to="/">
      <h1 class="header__title">学習用サイト</h1>
    </NuxtLink>
  </header>
</template>

<style scoped>

/* ヘッダー */
.header {
  width: 100vw;
  height: 80px;
  padding-block: 10px;
  border: solid 1px #2b2a27;
  background-color: #eab98b;
  text-align: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10;
}

.header__title {
  color: #20201e;
  font-size: 2.5rem;
  font-weight: 600;
  transition: 0.3s;
}

.header__title:hover {
  opacity: 0.7;
}

</style>

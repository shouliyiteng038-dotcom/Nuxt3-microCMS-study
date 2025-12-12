<script setup lang="ts">
import type { My_site } from "~~/types/my-site";
import type { MicroCMSListResponse } from "microcms-js-sdk";


// const { data } = await useMicroCMSGetList<My_site>({
//   endpoint: "my-site",
// });

const { data } = await useAsyncData<MicroCMSListResponse<My_site>>("my-site-list", () =>
  $fetch('/api/my-site')
);

useHead({
  title: '学習用サイト'
});
</script>

<template>
  <section class="section section--products">
    <h2 class="section__title">商品一覧</h2>
    <ul class="products">
      <li class="products__item" v-for="product in data?.contents" :key="product.id">
        <NuxtLink :to="`products/${product.id}/`">
          <h3 class="products__title">{{ product.title }}</h3>
          <img
            class="products__img"
            :src="product.image?.url"
            :width="product.image?.width"
            :height="product.image?.height"
            alt=""
          />
        </NuxtLink>
      </li>
    </ul>
  </section>

</template>

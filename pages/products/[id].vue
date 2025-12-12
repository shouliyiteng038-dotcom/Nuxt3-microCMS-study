<script setup lang="ts">
  import type { My_site } from "~~/types/my-site";

  const { params } = useRoute();
  const contentId = Array.isArray(params.id) ? params.id[0]! : params.id!;
  const { data } = await useAsyncData<My_site>(
    `product-${contentId}`,
    () => $fetch(`/api/products/${contentId}`)
  );

  useHead({
    title: data.value?.title + '　|　学習用サイト'
  });
</script>

<template>
  <div class="product">
    <div class="product__contents">
      <div class="product__info">
        <h3 class="product__title">{{ data?.title }}</h3>
        <p class="product__body">
          {{ data?.body }}
        </p>
        <p class="product__money">
          {{ data?.price?.toLocaleString() }}円（税込み）
        </p>
      </div>
      <div class="product__info">
        <img class="product__img"
          :src="data?.image?.url"
          :width="data?.image?.width"
          :height="data?.image?.height"
          alt="" />
      </div>
    </div>
    <button class="product__button">
      購入する
    </button>
  </div>
</template>

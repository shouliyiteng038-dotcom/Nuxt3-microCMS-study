import type { My_site } from "~~/types/my-site";
import type { MicroCMSListResponse } from "microcms-js-sdk";

export default defineEventHandler(async () => {
  const serviceDomain = process.env.NUXT_MICROCMS_SERVICE_DOMAIN;
  const apiKey = process.env.NUXT_MICROCMS_API_KEY;

  const url = `https://${serviceDomain}.microcms.io/api/v1/my-site`;

  const data = await $fetch<MicroCMSListResponse<My_site>>(url, {
    headers: { 'X-MICROCMS-API-KEY': apiKey ?? '' }
  });

  return data;
});


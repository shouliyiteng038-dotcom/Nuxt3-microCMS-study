import type { My_site } from "~~/types/my-site";

export default defineEventHandler(async (event) => {
  const serviceDomain = process.env.NUXT_MICROCMS_SERVICE_DOMAIN;
  const apiKey = process.env.NUXT_MICROCMS_API_KEY;

  const { id } = getRouterParams(event);

  const url = `https://${serviceDomain}.microcms.io/api/v1/my-site/${id}`;

  const data = await $fetch<My_site>(url, {
    headers: { "X-MICROCMS-API-KEY": apiKey ?? "" },
  });

  return data;
});

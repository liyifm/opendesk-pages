import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

export const onRequest = defineRouteMiddleware(({ locals }) => {
  if (locals.starlightRoute.isFallback) locals.starlightRoute.entry.data.pagefind = false;
});

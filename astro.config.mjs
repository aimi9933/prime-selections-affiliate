import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";
// import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: 'https://primeselections.com', // Replace with actual domain
  integrations: [tailwind()], // sitemap disabled temporarily due to build error
  output: 'static'
});

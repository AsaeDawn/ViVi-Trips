<script lang="ts">
  import "../app.css";
  import { theme } from "$lib/stores/theme";
</script>

<svelte:head>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link
    rel="preconnect"
    href="https://fonts.gstatic.com"
    crossorigin="anonymous"
  />
  <link
    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@400;600;700&display=swap"
    rel="stylesheet"
  />
</svelte:head>

<div
  class="fixed inset-0 z-[-1] pointer-events-none transition-opacity duration-1000"
>
  {#if $theme === "dark"}
    <img src="/landing/dark_bg.jpg" alt="" class="w-full h-full object-cover" />
  {:else}
    <img
      src="/landing/light_bg.jpg"
      alt=""
      class="w-full h-full object-cover"
    />
  {/if}
  <div class="absolute inset-0 bg-white/10 dark:bg-black/20"></div>
</div>

<slot />

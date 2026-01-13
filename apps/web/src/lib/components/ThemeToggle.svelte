<script lang="ts">
  import { theme } from "$lib/stores/theme";
  import { scale } from "svelte/transition";

  function toggle() {
    theme.update((t) => (t === "dark" ? "light" : "dark"));
  }

  export let className = "";
</script>

<button
  on:click={toggle}
  class="p-2.5 rounded-full
         bg-white/80 dark:bg-black/50 backdrop-blur-md
         border border-gray-200 dark:border-white/10
         shadow-sm hover:scale-110 active:scale-95
         transition-all duration-300 group
         hover:shadow-blue-500/20 {className}"
  aria-label="Toggle Theme"
>
  {#if $theme === "dark"}
    <span in:scale={{ duration: 300, start: 0.5 }} class="block text-xl"
      >🌙</span
    >
  {:else}
    <span
      in:scale={{ duration: 300, start: 0.5 }}
      class="block text-xl group-hover:rotate-45 transition-transform">☀️</span
    >
  {/if}
</button>

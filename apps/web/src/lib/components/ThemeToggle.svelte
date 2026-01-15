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
  class="w-11 h-11 flex items-center justify-center rounded-full
         bg-white/40 dark:bg-black/40 backdrop-blur-md
         border border-white/20 dark:border-white/10
         shadow-lg hover:scale-110 active:scale-95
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

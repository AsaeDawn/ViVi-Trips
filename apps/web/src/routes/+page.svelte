<script lang="ts">
  import { theme } from "$lib/stores/theme";
  import { onMount } from "svelte";
  import { fade } from "svelte/transition";
  import { goto, preloadData } from "$app/navigation";
  import ThemeToggle from "$lib/components/ThemeToggle.svelte";
  import Button from "$lib/components/ui/Button.svelte";

  let showSplash = true;

  onMount(() => {
    const timer = setTimeout(() => {
      showSplash = false;
    }, 2000);
    return () => clearTimeout(timer);
  });
</script>

{#if showSplash}
  <div
    out:fade={{ duration: 1000 }}
    class="fixed inset-0 z-100 flex items-center justify-center bg-white dark:bg-gray-900"
  >
    <img
      src={$theme === "dark"
        ? "/landing/dark_loading.jpg"
        : "/landing/light_loading.jpg"}
      alt="ViVi Trips"
      class="w-full h-full object-cover animate-scale-in"
    />
  </div>
{/if}

<div
  class="relative min-h-screen overflow-hidden flex flex-col items-center justify-center p-6 transition-colors duration-500"
>
  <header
    class="absolute top-0 w-full py-3 px-6 flex justify-between items-center z-50"
  >
    <img
      src="/landing/logo.png"
      alt="ViVi Trips Logo"
      class="h-12 md:h-16 w-auto object-contain"
    />
    <div class="flex items-center gap-4">
      <Button
        variant="secondary"
        className="px-6 py-2"
        on:click={() => goto("/trips")}>Trips</Button
      >
      <ThemeToggle />
    </div>
  </header>

  <main
    class="text-center max-w-2xl glass-card p-8 md:p-12 rounded-3xl border border-white/50 dark:border-white/5 shadow-2xl relative z-10 mx-4 md:mx-auto backdrop-blur-md"
  >
    <div class="flex justify-center mb-8">
      <img
        src="/landing/logo.png"
        alt="ViVi Trips"
        class="h-28 md:h-48 w-auto drop-shadow-2xl"
      />
    </div>

    <p
      class="text-lg md:text-2xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed font-light"
    >
      Experience the world with <span
        class="font-semibold text-blue-600 dark:text-blue-400">AI-curated</span
      > itineraries tailored just for you.
    </p>

    <div class="space-y-4">
      <Button
        on:click={() => goto("/plan")}
        on:mouseenter={() => preloadData("/plan")}
        className="text-lg px-10 py-4 shadow-xl shadow-blue-500/30"
      >
        Start Your Journey ✨
      </Button>

      <p class="text-sm text-gray-500 dark:text-gray-400 mt-6">
        Free • Instant • Personalized
      </p>
    </div>
  </main>
</div>

<style>
  @keyframes blob {
    0% {
      transform: translate(0px, 0px) scale(1);
    }
    33% {
      transform: translate(30px, -50px) scale(1.1);
    }
    66% {
      transform: translate(-20px, 20px) scale(0.9);
    }
    100% {
      transform: translate(0px, 0px) scale(1);
    }
  }
  .animate-blob {
    animation: blob 7s infinite;
    will-change: transform;
  }
  .animation-delay-2000 {
    animation-delay: 2s;
  }
  @keyframes scale-in {
    0% {
      transform: scale(0.9);
      opacity: 0;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }
  .animate-scale-in {
    animation: scale-in 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
</style>

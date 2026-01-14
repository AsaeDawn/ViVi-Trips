<script lang="ts">
  import { goto, preloadData } from "$app/navigation";
  import ThemeToggle from "$lib/components/ThemeToggle.svelte";
  import Button from "$lib/components/ui/Button.svelte";
</script>

<div
  class="relative min-h-screen overflow-hidden flex flex-col items-center justify-center p-6 bg-gray-50 dark:bg-gray-900 transition-colors duration-500"
>
  <!-- Dynamic Background Gradient -->
  <div
    class="absolute inset-0 z-0 bg-gradient-to-br from-blue-100/50 via-purple-50/50 to-orange-50/50 dark:from-blue-900/20 dark:via-purple-900/20 dark:to-orange-900/20 animate-gradient-slow pointer-events-none"
  ></div>

  <!-- Decorative Blobs -->
  <div
    class="absolute top-[-10%] right-[-5%] w-96 h-96 bg-blue-300/40 dark:bg-blue-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob"
  ></div>
  <div
    class="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-purple-300/40 dark:bg-purple-600/20 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-30 animate-blob animation-delay-2000"
  ></div>

  <header class="absolute top-0 w-full p-6 flex justify-end">
    <ThemeToggle />
  </header>

  <main
    class="text-center max-w-2xl glass-card p-8 md:p-12 rounded-3xl border border-white/50 dark:border-white/5 shadow-2xl relative z-10 mx-4 md:mx-auto"
  >
    <h1
      class="text-4xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 font-display"
    >
      ViVi Trips
    </h1>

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
</style>

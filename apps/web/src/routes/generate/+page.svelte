<script lang="ts">
  import { onMount } from "svelte";
  import { goto } from "$app/navigation";
  import { page } from "$app/stores";
  import ThemeToggle from "$lib/components/ThemeToggle.svelte";

  let error = "";

  onMount(async () => {
    const tripId = $page.url.searchParams.get("tripId");
    if (!tripId) return;

    try {
      const res = await fetch(`/api/trips/${tripId}/generate`, {
        method: "POST",
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to generate trip");
      }

      goto(`/trip/${tripId}`);
    } catch (e) {
      error = (e as Error).message;
      console.error(e);
    }
  });
</script>

<header class="absolute top-0 right-0 p-6 z-50">
  <ThemeToggle />
</header>

{#if error}
  <div
    class="min-h-screen flex items-center justify-center p-4 bg-gray-50 dark:bg-gray-900 transition-colors duration-500"
  >
    <div
      class="glass-card p-10 rounded-3xl text-center max-w-md w-full border border-red-100 dark:border-red-900/30"
    >
      <div class="text-5xl mb-4">🙈</div>
      <h2
        class="text-2xl font-bold mb-2 text-gray-900 dark:text-white font-display"
      >
        Oops!
      </h2>
      <p class="text-red-500 dark:text-red-400 mb-6">{error}</p>
      <a
        href="/plan"
        class="inline-block px-6 py-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl font-medium hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
      >
        Try Again
      </a>
    </div>
  </div>
{:else}
  <div
    class="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50 dark:bg-gray-900 transition-colors duration-500"
  >
    <div class="relative w-32 h-32 mb-8">
      <div
        class="absolute inset-0 border-4 border-blue-200 dark:border-blue-900 rounded-full animate-ping opacity-25"
      ></div>
      <div
        class="absolute inset-0 border-4 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin"
      ></div>
      <div
        class="absolute inset-0 flex items-center justify-center text-4xl animate-bounce"
      >
        ✈️
      </div>
    </div>

    <h2
      class="text-2xl font-bold text-gray-900 dark:text-white font-display mb-2"
    >
      Planning your trip...
    </h2>
    <p class="text-gray-500 dark:text-gray-400 animate-pulse">
      Consulting the travel spirits ✨
    </p>
  </div>
{/if}

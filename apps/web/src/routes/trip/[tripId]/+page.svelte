<script lang="ts">
  import { goto } from "$app/navigation";
  import { onMount } from "svelte";
  import { page } from "$app/stores";
  import DayCard from "$lib/components/Itinerary/DayCard.svelte";
  import ThemeToggle from "$lib/components/ThemeToggle.svelte";
  import Button from "$lib/components/ui/Button.svelte";

  import type { Trip } from "$lib/types";

  let trip: Trip | null = null;
  let loading = true;

  onMount(async () => {
    const tripId = $page.params.tripId;

    // Fetch the full trip details including the generated itinerary
    const res = await fetch(`/api/trips/${tripId}`);
    if (res.ok) {
      trip = await res.json();
    }

    loading = false;
  });

  function formatDate(dateStr: string) {
    if (!dateStr) return "TBD";
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr; // fallback to string if invalid
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }
</script>

<div class="min-h-screen transition-colors duration-500 flex flex-col">
  <header
    class="flex justify-between items-center bg-white/40 dark:bg-black/40 backdrop-blur-md dark:backdrop-blur-xl py-2 px-4 sticky top-0 z-20 border-b border-gray-100 dark:border-white/10"
  >
    <button
      class="cursor-pointer bg-transparent border-none p-0 flex items-center"
      on:click={() => goto("/")}
    >
      <img
        src="/landing/logo.png"
        alt="ViVi Trips"
        class="h-10 md:h-12 w-auto"
      />
    </button>
    <div class="flex items-center gap-2 md:gap-4">
      <Button
        variant="secondary"
        className="px-4 py-2 text-sm"
        on:click={() => goto("/trips")}
      >
        Trips
      </Button>
      <Button
        variant="secondary"
        className="px-4 py-2 text-sm"
        on:click={() => goto("/plan")}
      >
        Plan New
      </Button>
      <ThemeToggle />
    </div>
  </header>

  <main class="flex-1 max-w-4xl mx-auto w-full p-4 md:p-8">
    {#if loading}
      <div class="flex flex-col items-center justify-center py-20 space-y-4">
        <div
          class="w-12 h-12 border-4 border-blue-200 dark:border-blue-900 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin"
        ></div>
        <p class="text-gray-500 dark:text-white/80 dark:italic font-medium">
          Loading itinerary...
        </p>
      </div>
    {:else if !trip}
      <div class="text-center py-20 glass-card rounded-3xl p-12">
        <div class="text-6xl mb-6">🏝️</div>
        <h2
          class="text-3xl font-display font-bold text-gray-900 dark:text-white mb-2"
        >
          Trip not found
        </h2>
        <p class="text-gray-500 dark:text-white/80 dark:italic mb-8">
          It seems this itinerary has flown away.
        </p>
        <Button on:click={() => goto("/plan")}>Plan a new trip</Button>
      </div>
    {:else}
      <!-- Trip Header -->
      <div class="mb-12 text-center relative">
        <div
          class="absolute inset-0 bg-blue-500/5 dark:bg-blue-500/10 blur-[100px] z-0 rounded-full"
        ></div>
        <div class="relative z-10">
          <span
            class="inline-block px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-semibold tracking-wide uppercase mb-4"
          >
            {trip.input.numberOfPeople} Traveler{trip.input.numberOfPeople > 1
              ? "s"
              : ""} • {trip.input.pace} Pace
          </span>
          <h1
            class="text-3xl md:text-6xl font-display font-bold mb-6 text-gray-900 dark:text-white tracking-tight"
          >
            {trip.itinerary?.destination?.city ||
              trip.input.destination?.city ||
              trip.input.destination?.mainName ||
              trip.input.destination}
          </h1>

          <div
            class="flex flex-wrap justify-center gap-4 md:gap-8 text-gray-600 dark:text-white/90 dark:italic font-medium"
          >
            <div
              class="flex items-center gap-2 bg-white dark:bg-white/10 px-4 py-2 rounded-full shadow-sm border border-gray-100 dark:border-white/5"
            >
              <span>🗓️</span>
              <span
                >{formatDate(trip.input.startDate)} - {formatDate(
                  trip.input.endDate,
                )}</span
              >
            </div>
            <div
              class="flex items-center gap-2 bg-white dark:bg-white/10 px-4 py-2 rounded-full shadow-sm border border-gray-100 dark:border-white/5"
            >
              <span>💰</span>
              <span
                >Budget: {trip.itinerary?.totalBudget}
                {trip.itinerary?.currency}</span
              >
            </div>
          </div>
        </div>
      </div>

      <!-- Itinerary Timeline -->
      {#if trip.itinerary && trip.itinerary.days}
        <div class="space-y-8 relative">
          <!-- Timeline Vertical Line -->
          <div
            class="absolute left-0 lg:left-1/2 top-4 bottom-4 w-0.5 bg-gray-200 dark:bg-gray-800"
          ></div>

          {#each trip.itinerary.days as day, i}
            <div class="relative">
              <DayCard {day} baseDate={trip.input.startDate} />
            </div>
          {/each}
        </div>
      {/if}
    {/if}
  </main>
</div>

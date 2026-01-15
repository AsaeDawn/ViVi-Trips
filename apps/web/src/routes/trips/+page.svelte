<script lang="ts">
    import { onMount } from "svelte";
    import { fade, fly } from "svelte/transition";
    import { goto } from "$app/navigation";
    import ThemeToggle from "$lib/components/ThemeToggle.svelte";
    import Button from "$lib/components/ui/Button.svelte";
    import type { Trip } from "$lib/types";

    let trips: Trip[] = [];
    let loading = true;

    onMount(async () => {
        try {
            const response = await fetch("/api/trips");
            trips = await response.json();
            // Sort: newest first (assuming crypto.randomUUID doesn't give time, but store returns in insertion order)
            trips.reverse();
        } catch (e) {
            console.error("Failed to fetch trips", e);
        } finally {
            loading = false;
        }
    });

    function formatDate(dateStr: string) {
        return new Date(dateStr).toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
            year: "numeric",
        });
    }
</script>

<svelte:head>
    <title>Your Trips - ViVi Trips</title>
</svelte:head>

<div class="min-h-screen transition-colors duration-500 flex flex-col">
    <header
        class="py-3 px-6 flex justify-between items-center bg-white/40 dark:bg-black/40 backdrop-blur-md dark:backdrop-blur-xl border-b border-white/10 sticky top-0 z-50"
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
        <div class="flex items-center gap-4">
            <Button variant="secondary" on:click={() => goto("/plan")}
                >Plan New</Button
            >
            <ThemeToggle />
        </div>
    </header>

    <main class="flex-1 p-6 md:p-12 max-w-5xl mx-auto w-full">
        <h1
            class="text-3xl md:text-5xl font-bold mb-8 text-gray-900 dark:text-white font-display"
        >
            Your Generated Trips
        </h1>

        {#if loading}
            <div class="flex flex-col items-center justify-center py-20 gap-4">
                <div
                    class="w-12 h-12 border-4 border-blue-200 dark:border-blue-900 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin"
                ></div>
                <p
                    class="text-gray-500 dark:text-white/80 dark:italic font-medium"
                >
                    Loading your history...
                </p>
            </div>
        {:else if trips.length === 0}
            <div class="glass-card p-12 text-center rounded-3xl" in:fade>
                <p
                    class="text-xl text-gray-600 dark:text-white/80 dark:italic mb-6"
                >
                    You haven't planned any trips yet.
                </p>
                <Button on:click={() => goto("/plan")}
                    >Start Your First Journey ✨</Button
                >
            </div>
        {:else}
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                {#each trips as trip, i (trip.id)}
                    <button
                        class="text-left glass-card p-6 rounded-3xl hover:scale-[1.02] transition-all duration-300 border border-white/20 group"
                        on:click={() => goto(`/trip/${trip.id}`)}
                        in:fly={{ y: 20, duration: 400, delay: i * 50 }}
                    >
                        <div class="flex justify-between items-start mb-4">
                            <h2
                                class="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                            >
                                {trip.input.destination.city ||
                                    trip.input.destination.mainName ||
                                    trip.input.destination}
                            </h2>
                            <span
                                class="px-3 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold rounded-full uppercase tracking-wider"
                            >
                                {trip.status}
                            </span>
                        </div>

                        <div
                            class="space-y-2 text-gray-600 dark:text-white/80 dark:italic"
                        >
                            <p class="flex items-center gap-2 text-sm">
                                <span>📅</span>
                                {formatDate(trip.input.startDate)} - {formatDate(
                                    trip.input.endDate,
                                )}
                            </p>
                            <p class="flex items-center gap-2 text-sm">
                                <span>👥</span>
                                {trip.input.numberOfPeople} People
                            </p>
                            {#if trip.itinerary?.totalBudget}
                                <p class="flex items-center gap-2 text-sm">
                                    <span>💰</span>
                                    {trip.itinerary.totalBudget}
                                    {trip.input.currency}
                                </p>
                            {/if}
                        </div>
                    </button>
                {/each}
            </div>
        {/if}
    </main>
</div>

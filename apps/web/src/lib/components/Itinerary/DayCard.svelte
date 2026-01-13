<script lang="ts">
    import type { AIDay } from "$lib/ai/itinerarySchema";
    import ActivityItem from "./ActivityItem.svelte";

    export let day: AIDay;
</script>

<div
    class="mb-8 relative pl-8 border-l-2 border-gray-200 dark:border-gray-800 last:mb-0"
>
    <!-- Dot on timeline -->
    <div
        class="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 dark:bg-blue-500 border-4 border-white dark:border-gray-900 shadow-sm"
    ></div>

    <div class="mb-4">
        <h3 class="text-xl font-bold text-gray-900 dark:text-white">
            Day {day.dayNumber}
        </h3>
        {#if day.summary}
            <p class="text-gray-600 dark:text-gray-400 mt-1 italic">
                {day.summary}
            </p>
        {/if}
        <div class="text-sm text-gray-500 dark:text-gray-500 mt-1">
            Estimated Daily Budget: {day.dailyBudget}
        </div>
    </div>

    <div class="space-y-3">
        {#each day.activities as activity}
            <ActivityItem {activity} />
        {/each}
    </div>
</div>

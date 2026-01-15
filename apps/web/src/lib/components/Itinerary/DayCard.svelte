<script lang="ts">
    import type { AIDay } from "$lib/ai/itinerarySchema";
    import ActivityItem from "./ActivityItem.svelte";

    export let day: AIDay;
    export let baseDate: string | undefined = undefined;

    $: formattedDayDate = baseDate
        ? getFormattedDayDate(baseDate, day.dayNumber)
        : "";

    function getFormattedDayDate(base: string, dayNum: number) {
        const date = new Date(base);
        date.setDate(date.getDate() + (dayNum - 1));
        return date.toLocaleDateString(undefined, {
            weekday: "long",
            month: "short",
            day: "numeric",
        });
    }
</script>

<div
    class="mb-8 relative pl-8 border-l-2 border-gray-200 dark:border-gray-800 last:mb-0"
>
    <!-- Dot on timeline -->
    <div
        class="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 dark:bg-blue-500 border-4 border-white dark:border-gray-900 shadow-sm"
    ></div>

    <div class="mb-4">
        <div class="flex flex-col md:flex-row md:items-baseline md:gap-3">
            <h3 class="text-xl font-bold text-gray-900 dark:text-white">
                Day {day.dayNumber}
            </h3>
            {#if formattedDayDate}
                <span
                    class="text-sm font-medium text-blue-600 dark:text-blue-400"
                >
                    {formattedDayDate}
                </span>
            {/if}
        </div>
        {#if day.summary}
            <p class="text-gray-600 dark:text-white/80 dark:italic mt-1 italic">
                {day.summary}
            </p>
        {/if}
        <div class="text-sm text-gray-500 dark:text-white/70 dark:italic mt-1">
            Estimated Daily Budget: {day.dailyBudget}
        </div>
    </div>

    <div class="space-y-3">
        {#each day.activities as activity}
            <ActivityItem {activity} />
        {/each}
    </div>
</div>

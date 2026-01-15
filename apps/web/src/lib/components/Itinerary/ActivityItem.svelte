<script lang="ts">
    import type { AIActivity } from "$lib/ai/itinerarySchema";

    export let activity: AIActivity;

    // Simple icon mapping based on category
    const icons = {
        food: "🍔",
        sightseeing: "📸",
        travel: "🚕",
        experience: "🎭",
        "free-time": "🧘",
    };

    $: icon = icons[activity.category as keyof typeof icons] || "📍";
</script>

<div
    class="flex items-start gap-3 p-3 bg-white/50 dark:bg-white/5 backdrop-blur-sm dark:backdrop-blur-xl rounded-xl border border-gray-200 dark:border-white/10 hover:bg-white/80 dark:hover:bg-white/10 transition-colors"
>
    <span class="text-2xl">{icon}</span>
    <div class="flex-1">
        <h4 class="font-semibold text-gray-900 dark:text-gray-100">
            {activity.title}
        </h4>
        <p
            class="text-sm text-gray-500 dark:text-white/70 dark:italic capitalize"
        >
            {activity.category}
        </p>
    </div>
    <div class="text-sm font-medium text-gray-900 dark:text-gray-100">
        ~{activity.estimatedCost}
    </div>
</div>

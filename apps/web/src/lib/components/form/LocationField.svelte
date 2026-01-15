<script lang="ts">
    import { onMount, createEventDispatcher } from "svelte";
    import { fade, slide } from "svelte/transition";

    export let label: string = "";
    export let id: string = "";
    export let placeholder: string = "e.g. Kyoto, Paris...";
    export let value: string = "";
    export let selectedLocation: any = null;

    const dispatch = createEventDispatcher();

    let query = value;
    let suggestions: any[] = [];
    let showSuggestions = false;
    let isLoading = false;
    let debounceTimer: ReturnType<typeof setTimeout>;

    onMount(() => {
        if (!id) {
            id = `location-${Math.random().toString(36).slice(2, 9)}`;
        }
    });

    async function fetchSuggestions() {
        if (query.length < 3) {
            suggestions = [];
            return;
        }

        isLoading = true;
        try {
            // Nominatim API for geocoding
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&addressdetails=1&limit=5`,
            );
            const data = await response.json();

            // Filter for cities, countries, and places (roughly)
            suggestions = data.map((item: any) => ({
                display_name: item.display_name,
                name: item.name,
                type: item.type,
                lat: item.lat,
                lon: item.lon,
                address: item.address,
            }));
        } catch (error) {
            console.error("Error fetching locations:", error);
        } finally {
            isLoading = false;
        }
    }

    function handleInput() {
        clearTimeout(debounceTimer);
        showSuggestions = true;
        debounceTimer = setTimeout(() => {
            fetchSuggestions();
        }, 500);
    }

    function selectSuggestion(suggestion: any) {
        query = suggestion.display_name;
        value = suggestion.display_name;

        // Extract city/country for cleaner display in results
        const addr = suggestion.address;
        const city =
            addr.city ||
            addr.town ||
            addr.village ||
            addr.municipality ||
            suggestion.name;
        const country = addr.country;

        selectedLocation = {
            ...suggestion,
            displayName: suggestion.display_name,
            mainName: suggestion.name,
            city,
            country,
        };

        showSuggestions = false;
        dispatch("select", { suggestion: selectedLocation });
    }

    // Close suggestions on click outside
    function handleOuterClick(e: MouseEvent) {
        const target = e.target as HTMLElement;
        if (!target.closest(`#container-${id}`)) {
            showSuggestions = false;
        }
    }

    onMount(() => {
        window.addEventListener("click", handleOuterClick);
        return () => window.removeEventListener("click", handleOuterClick);
    });
</script>

<section class="mb-6 relative" id="container-{id}">
    <label
        for={id}
        class="block mb-2 font-medium text-gray-900 dark:text-gray-100"
    >
        {label}
    </label>

    <div class="relative">
        <input
            {id}
            type="text"
            {placeholder}
            bind:value={query}
            class="mt-2 p-3 bg-white dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl w-full text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all pr-10"
            on:input={handleInput}
            autocomplete="off"
        />

        {#if isLoading}
            <div class="absolute right-3 top-1/2 -translate-y-1/2 mt-1">
                <div
                    class="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"
                ></div>
            </div>
        {/if}
    </div>

    {#if showSuggestions && suggestions.length > 0}
        <div
            transition:slide={{ duration: 200 }}
            class="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-white/10 rounded-xl shadow-2xl max-h-60 overflow-y-auto"
        >
            <ul class="py-2">
                {#each suggestions as suggestion}
                    <li>
                        <button
                            type="button"
                            class="w-full text-left px-4 py-3 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-900 dark:text-gray-100 transition-colors flex flex-col"
                            on:click={() => selectSuggestion(suggestion)}
                        >
                            <span class="font-medium">{suggestion.name}</span>
                            <span
                                class="text-xs text-gray-500 dark:text-gray-400 truncate"
                            >
                                {suggestion.display_name}
                            </span>
                        </button>
                    </li>
                {/each}
            </ul>
        </div>
    {/if}
</section>

<style>
    /* Custom scrollbar for suggestions */
    ::-webkit-scrollbar {
        width: 6px;
    }
    ::-webkit-scrollbar-track {
        background: transparent;
    }
    ::-webkit-scrollbar-thumb {
        background: #cbd5e1;
        border-radius: 10px;
    }
    .dark ::-webkit-scrollbar-thumb {
        background: #475569;
    }
</style>

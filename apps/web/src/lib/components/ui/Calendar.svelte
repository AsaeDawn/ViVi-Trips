<script lang="ts">
    import { createEventDispatcher } from "svelte";
    import { scale } from "svelte/transition";

    export let value: string = ""; // YYYY-MM-DD
    export let min: string = ""; // YYYY-MM-DD
    export let startDate: string = ""; // YYYY-MM-DD

    const dispatch = createEventDispatcher();

    let displayedDate = value ? new Date(value) : new Date();
    $: year = displayedDate.getFullYear();
    $: month = displayedDate.getMonth();

    const monthNames = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];

    function getDaysInMonth(y: number, m: number) {
        return new Date(y, m + 1, 0).getDate();
    }

    function getFirstDayOfMonth(y: number, m: number) {
        return new Date(y, m, 1).getDay();
    }

    function prevMonth() {
        displayedDate = new Date(year, month - 1, 1);
    }

    function nextMonth() {
        displayedDate = new Date(year, month + 1, 1);
    }

    function selectDate(d: number) {
        // Construct local date string to avoid timezone issues
        const selected = new Date(year, month, d);

        // Format manually to YYYY-MM-DD
        const y = selected.getFullYear();
        const m = String(selected.getMonth() + 1).padStart(2, "0");
        const dayStr = String(selected.getDate()).padStart(2, "0");
        const dateString = `${y}-${m}-${dayStr}`;

        value = dateString;
        dispatch("select", dateString);
    }

    // Reactive grid generation
    $: daysInMonth = getDaysInMonth(year, month);
    $: firstDay = getFirstDayOfMonth(year, month);
    $: blanks = Array(firstDay).fill(null);
    $: days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    // Validation helper
    $: isDateDisabled = (d: number) => {
        if (!min) return false;
        const current = new Date(year, month, d);
        const minDate = new Date(min);
        // Set hours to 0 to compare dates only
        current.setHours(0, 0, 0, 0);
        minDate.setHours(0, 0, 0, 0);
        return current < minDate;
    };

    $: isToday = (d: number) => {
        const today = new Date();
        return (
            d === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        );
    };

    $: isStartDate = (d: number) => {
        if (!startDate) return false;
        const target = new Date(startDate);
        return (
            target.getDate() === d &&
            target.getMonth() === month &&
            target.getFullYear() === year
        );
    };

    $: isSelected = (d: number) => {
        if (!value) return false;
        const target = new Date(value);
        return (
            target.getDate() === d &&
            target.getMonth() === month &&
            target.getFullYear() === year
        );
    };
</script>

<div
    class="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-2xl p-4 shadow-2xl w-[320px]"
    transition:scale={{ duration: 200, start: 0.95 }}
>
    <!-- Header -->
    <div class="flex items-center justify-between mb-4">
        <button
            class="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors text-gray-600 dark:text-gray-300"
            on:click={prevMonth}
        >
            &lt;
        </button>
        <div class="font-bold text-gray-900 dark:text-gray-100">
            {monthNames[month]}
            {year}
        </div>
        <button
            class="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors text-gray-600 dark:text-gray-300"
            on:click={nextMonth}
        >
            &gt;
        </button>
    </div>

    <!-- Days Header -->
    <div class="grid grid-cols-7 mb-2">
        {#each ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as day}
            <div
                class="text-center text-xs font-semibold text-gray-400 uppercase tracking-wide"
            >
                {day}
            </div>
        {/each}
    </div>

    <!-- Calendar Grid -->
    <div class="grid grid-cols-7 gap-1">
        {#each blanks as _}
            <div></div>
        {/each}
        {#each days as day}
            {@const disabled = isDateDisabled(day)}
            {@const selected = isSelected(day)}
            {@const isStart = isStartDate(day)}
            {@const today = isToday(day)}
            <button
                {disabled}
                on:click={() => selectDate(day)}
                class="
          h-9 w-9 rounded-full flex items-center justify-center text-sm font-medium transition-all relative
          {selected
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 scale-105 z-10'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10'}
          {isStart && !selected
                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                    : ''}
          {disabled
                    ? 'opacity-20 cursor-not-allowed hover:bg-transparent dark:hover:bg-transparent'
                    : 'cursor-pointer'}
          {today && !selected && !isStart
                    ? 'border border-blue-500 text-blue-600 dark:text-blue-400 font-bold'
                    : ''}
        "
            >
                {day}
            </button>
        {/each}
    </div>
</div>

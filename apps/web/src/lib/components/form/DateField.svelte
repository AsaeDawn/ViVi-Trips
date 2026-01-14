<script lang="ts">
  import { onMount, createEventDispatcher } from "svelte";
  import { fade } from "svelte/transition";
  import Calendar from "$lib/components/ui/Calendar.svelte";
  import { clickOutside } from "$lib/utils"; // We might need to add this action or inline it

  export let label: string = "";
  export let value: string = "";
  export let min: string = ""; // Add min prop
  export let startDate: string = ""; // Add startDate prop

  const dispatch = createEventDispatcher();
  let isOpen = false;

  function toggle() {
    isOpen = !isOpen;
  }

  function handleSelect(e: CustomEvent<string>) {
    value = e.detail;
    dispatch("input", { value });
    // isOpen = false; // Keep open after selection as requested
  }

  function handleClickOutside(event: MouseEvent) {
    if (isOpen) {
      const target = event.target as HTMLElement;
      // check if click is inside the component
      if (!document.getElementById(`date-field-${label}`)?.contains(target)) {
        isOpen = false;
      }
    }
  }

  // Format for display
  $: displayValue = value
    ? new Date(value).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Select date";
</script>

<svelte:window on:click={handleClickOutside} />

<div class="mb-6 relative" id={`date-field-${label}`}>
  <div class="block mb-2 font-medium text-gray-900 dark:text-gray-100">
    {label}
  </div>

  <button
    on:click={toggle}
    class="w-full text-left p-4 rounded-xl bg-white dark:bg-black/20 border border-gray-200 dark:border-white/10
           text-gray-900 dark:text-gray-100 font-medium
           hover:border-blue-500/50 focus:ring-2 focus:ring-blue-500/50 transition-all flex items-center justify-between"
    type="button"
  >
    <span class={!value ? "text-gray-400" : ""}>{displayValue}</span>
    <span class="text-xl opacity-50">📅</span>
  </button>

  {#if isOpen}
    <div
      class="absolute top-full left-0 mt-2 md:left-full md:top-0 md:ml-6 md:mt-0 z-50"
      transition:fade={{ duration: 100 }}
    >
      <Calendar {value} {min} {startDate} on:select={handleSelect} />
    </div>
  {/if}
</div>

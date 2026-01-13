<script lang="ts">
  import { onMount, createEventDispatcher } from "svelte";
  export let label: string = "";
  export let id: string = "";
  export let name: string = "";
  export let placeholder: string = "";
  export let type: string = "text";
  export let value: string = "";
  const dispatch = createEventDispatcher();

  onMount(() => {
    if (!id) {
      id = `text-${Math.random().toString(36).slice(2, 9)}`;
    }
  });

  function handleInput(e: Event) {
    const target = e.target as HTMLInputElement;
    value = target.value;
    dispatch("input", { value });
  }
</script>

<section class="mb-6">
  <label
    for={id}
    class="block mb-2 font-medium text-gray-900 dark:text-gray-100"
  >
    {label}
  </label>

  <input
    {id}
    {name}
    {type}
    {placeholder}
    bind:value
    class="mt-2 p-3 bg-white dark:bg-black/20 border border-gray-200 dark:border-white/10 rounded-xl w-full text-gray-900 dark:text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
    on:input={handleInput}
  />
</section>

<script lang="ts">
  import ThemeToggle from "$lib/components/ThemeToggle.svelte";
  import { goto } from "$app/navigation";
  import { fade, fly } from "svelte/transition";
  import Button from "$lib/components/ui/Button.svelte";
  import TextField from "$lib/components/form/TextField.svelte";
  import DateField from "$lib/components/form/DateField.svelte";
  import ToggleGroup from "$lib/components/form/ToggleGroup.svelte";

  // step control
  let step = 0;
  const totalSteps = 6;

  // form state
  let destination = "";
  let travelStart = "";
  let travelEnd = "";
  let activities: string[] = [];
  let budget = "";
  let pace = "";
  let numberOfPeople = 1;

  function next() {
    step += 1;
  }

  function back() {
    if (step > 0) step -= 1;
  }

  const activityOptions = [
    { value: "food", label: "🍔 Food" },
    { value: "nature", label: "🌿 Nature" },
    { value: "culture", label: "🏛️ Culture" },
    { value: "shopping", label: "🛍️ Shopping" },
    { value: "nightlife", label: "🌃 Nightlife" },
  ];

  const budgetOptions = [
    { value: "low", label: "💸 Budget" },
    { value: "medium", label: "💰 Comfort" },
    { value: "high", label: "🤑 Luxury" },
  ];

  const paceOptions = [
    { value: "relaxed", label: "🧘 Relaxed" },
    { value: "moderate", label: "🚶 Moderate" },
    { value: "fast", label: "🏃 Fast" },
  ];

  async function submitPlan() {
    const payload = {
      destination,
      travelStart,
      travelEnd,
      activities,
      budget,
      pace,
      numberOfPeople,
    };
    const res = await fetch("/api/trips", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      alert("Failed to create trip");
      return;
    }

    const { tripId } = await res.json();
    goto(`/generate?tripId=${tripId}`);
  }
</script>

<div
  class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-500 flex flex-col"
>
  <header class="p-6 flex justify-between items-center">
    <div
      class="text-xl font-display font-bold text-gray-900 dark:text-white cursor-pointer"
      on:click={() => goto("/")}
    >
      ViVi
    </div>
    <ThemeToggle />
  </header>

  <main class="flex-1 flex items-center justify-center p-4">
    <div class="w-full max-w-lg">
      <div class="mb-8">
        <div
          class="flex justify-between text-sm font-medium text-gray-500 dark:text-gray-400 mb-2"
        >
          <span>Step {step + 1} of {totalSteps}</span>
          <span>{Math.round(((step + 1) / totalSteps) * 100)}%</span>
        </div>
        <div
          class="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"
        >
          <div
            class="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-500 ease-out"
            style="width: {((step + 1) / totalSteps) * 100}%"
          ></div>
        </div>
      </div>

      <div
        class="glass-card p-8 md:p-10 rounded-3xl shadow-xl min-h-[400px] flex flex-col justify-center border border-white/50 dark:border-white/5"
      >
        {#key step}
          <div
            in:fly={{ x: 20, duration: 400, delay: 100 }}
            out:fade={{ duration: 200 }}
            class="space-y-6"
          >
            {#if step === 0}
              <h2
                class="text-3xl font-display font-bold text-gray-900 dark:text-white"
              >
                Where to? 🌍
              </h2>
              <TextField
                label="Destination"
                placeholder="e.g. Kyoto, Paris..."
                bind:value={destination}
              />
            {:else if step === 1}
              <h2
                class="text-3xl font-display font-bold text-gray-900 dark:text-white"
              >
                Start Date 📅
              </h2>
              <DateField
                label="When does the adventure begin?"
                bind:value={travelStart}
              />
            {:else if step === 2}
              <h2
                class="text-3xl font-display font-bold text-gray-900 dark:text-white"
              >
                End Date 🏁
              </h2>
              <DateField label="When do you return?" bind:value={travelEnd} />
            {:else if step === 3}
              <h2
                class="text-3xl font-display font-bold text-gray-900 dark:text-white"
              >
                Interests 🎨
              </h2>
              <ToggleGroup
                label="Select what you enjoy"
                options={activityOptions}
                bind:value={activities}
              />
            {:else if step === 4}
              <h2
                class="text-3xl font-display font-bold text-gray-900 dark:text-white"
              >
                Budget 💵
              </h2>
              <ToggleGroup
                label="Your preferred spending range"
                type="radio"
                options={budgetOptions}
                bind:value={budget}
              />
            {:else if step === 5}
              <h2
                class="text-3xl font-display font-bold text-gray-900 dark:text-white"
              >
                Pace ⚡
              </h2>
              <ToggleGroup
                label="How busy should the days be?"
                type="radio"
                options={paceOptions}
                bind:value={pace}
              />
            {/if}

            <div class="flex justify-between pt-6 mt-2">
              {#if step > 0}
                <Button variant="secondary" on:click={back}>Back</Button>
              {:else}
                <div></div>
              {/if}

              {#if step < totalSteps - 1}
                <Button
                  on:click={next}
                  disabled={(step === 0 && !destination) ||
                    (step === 1 && !travelStart) ||
                    (step === 2 && !travelEnd) ||
                    (step === 3 && activities.length === 0) ||
                    (step === 4 && !budget)}>Next</Button
                >
              {:else}
                <Button on:click={submitPlan} disabled={!pace}
                  >Create Itinerary ✨</Button
                >
              {/if}
            </div>
          </div>
        {/key}
      </div>
    </div>
  </main>
</div>

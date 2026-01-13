import { onMount } from 'svelte';
import { goto } from '$app/navigation';
import { page } from '$app/stores';

onMount(async () => {
  const tripId = $page.url.searchParams.get('tripId');
  if (!tripId) return;

  await fetch(`/api/trips/${tripId}/generate`, {
    method: 'POST'
  });

  goto(`/trip/${tripId}`);
});

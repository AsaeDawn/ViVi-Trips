import { writable } from "svelte/store";
import { browser } from "$app/environment";

type Theme = 'light' | 'dark';

const initial: Theme =
    browser && localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';

export const theme = writable<Theme>(initial);

/**
 * Subscribe to the theme store to persist values to localStorage and update the DOM.
 * This runs only in the browser to prevent SSR mismatches.
 */
theme.subscribe((value) => {
    if (!browser) return;
    localStorage.setItem('theme', value);
    document.documentElement.classList.toggle('dark', value === 'dark');

});

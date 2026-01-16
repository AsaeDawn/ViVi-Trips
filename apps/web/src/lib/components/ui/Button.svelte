<script lang="ts">
    export let disabled = false;
    export let type: "button" | "submit" = "button";
    export let variant: "primary" | "secondary" = "primary";
    export let className = "";

    const baseClass =
        "px-6 py-3 rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary:
            "bg-blue-600 dark:bg-blue-500 text-white hover:bg-blue-700 dark:hover:bg-blue-600 hover:shadow-lg hover:-translate-y-0.5 shadow-blue-500/20",
        secondary:
            "bg-white/20 dark:bg-white/10 text-gray-900 dark:text-white border border-gray-200 dark:border-white/10 hover:bg-white/30 dark:hover:bg-white/20 hover:border-gray-300 backdrop-blur-md",
    };
</script>

<button
    {type}
    {disabled}
    on:click
    on:mouseenter
    class="{baseClass} {variants[variant]} {className}"
>
    <slot />
</button>

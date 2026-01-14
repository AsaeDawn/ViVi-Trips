/**
 * Svelte action to detect clicks outside a specific node.
 * @param node - The DOM node to detect clicks outside of.
 * @param callbackFunction - (Optional) Function to call (not used in this simple version, as we dispatch event).
 */
export function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
        if (node && !node.contains(event.target as Node) && !event.defaultPrevented) {
            node.dispatchEvent(new CustomEvent('click_outside', { detail: node }));
        }
    }

    document.addEventListener('click', handleClick, true);

    return {
        destroy() {
            document.removeEventListener('click', handleClick, true);
        }
    }
}
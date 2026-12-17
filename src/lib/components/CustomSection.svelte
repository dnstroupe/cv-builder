<script>
  import { cvStore } from '$lib/stores/cvStore';
  import { plaintextPaste } from '$lib/actions/plaintextPaste.js';
  import CVSection from './CVSection.svelte';

  export let id;

  $: index = $cvStore.customSections.findIndex((c) => c.id === id);

  function remove() {
    if (!confirm('Delete this section and its content?')) return;
    const key = `custom-${id}`;
    $cvStore.customSections = $cvStore.customSections.filter((c) => c.id !== id);
    $cvStore.sectionOrder = $cvStore.sectionOrder.filter((s) => s !== key);
    $cvStore.hiddenSections = $cvStore.hiddenSections.filter((s) => s !== key);
  }
</script>

{#if index !== -1}
  <CVSection>
    <span slot="title" class="flex items-start justify-between gap-2">
      <span class="editable flex-1" contenteditable="true" use:plaintextPaste
        bind:innerHTML={$cvStore.customSections[index].title}></span>
      <button class="remove-btn w-6 h-6 text-sm no-print shrink-0" on:click={remove} aria-label="Delete section">×</button>
    </span>
    <p class="editable text-sm leading-relaxed whitespace-pre-line" contenteditable="true" use:plaintextPaste
      bind:innerHTML={$cvStore.customSections[index].body}></p>
  </CVSection>
{/if}

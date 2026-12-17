<script>
  import { cvStore } from '$lib/stores/cvStore';
  import { plaintextPaste } from '$lib/actions/plaintextPaste.js';
  import EntryTools from './EntryTools.svelte';
  export let entry;

</script>

<div class="cv-entry relative">
  <EntryTools list="projects" id={entry.id} label="project" />
  <div class="flex justify-between items-start gap-2">
    <h4 class="editable font-semibold flex-1" contenteditable="true" use:plaintextPaste bind:innerHTML={entry.name}></h4>
  </div>
  <p class="text-sm italic opacity-70 mb-1.5">
    <span class="editable" contenteditable="true" use:plaintextPaste bind:innerHTML={entry.date}></span>
    <span aria-hidden="true">·</span>
    <span class="editable not-italic" style="color: {$cvStore.headerColor};" contenteditable="true" use:plaintextPaste bind:innerHTML={entry.link}></span>
  </p>
  <p class="editable text-sm leading-relaxed" contenteditable="true" use:plaintextPaste bind:innerHTML={entry.description}></p>
</div>

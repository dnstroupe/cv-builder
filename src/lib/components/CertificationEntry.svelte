<script>
  import EntryTools from './EntryTools.svelte';
  import { plaintextPaste } from '$lib/actions/plaintextPaste.js';
  export let entry;

</script>

<div class="cv-entry relative">
  <EntryTools list="certifications" id={entry.id} label="certification" />
  <div class="flex justify-between items-start gap-2">
    <h4 class="editable font-semibold text-sm flex-1" contenteditable="true" use:plaintextPaste bind:innerHTML={entry.name}></h4>
  </div>
  <p class="text-sm opacity-80">
    <span class="editable" contenteditable="true" use:plaintextPaste bind:innerHTML={entry.issuer}></span>
    <span aria-hidden="true">·</span>
    <span class="editable italic opacity-80" contenteditable="true" use:plaintextPaste bind:innerHTML={entry.date}></span>
  </p>
</div>

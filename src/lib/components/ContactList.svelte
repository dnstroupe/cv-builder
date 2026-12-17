<script>
  import { cvStore } from '$lib/stores/cvStore';
  import { plaintextPaste } from '$lib/actions/plaintextPaste.js';
  import Icon from './Icon.svelte';

  // 'col' for sidebar templates, 'row' for header templates.
  export let direction = 'col';
</script>

<div class={direction === 'row'
  ? 'flex flex-wrap items-center gap-x-5 gap-y-2'
  : 'flex flex-col gap-2.5'}>
  <span class="flex items-center gap-2 text-sm">
    <Icon name="mail" />
    <span class="editable" contenteditable="true" use:plaintextPaste bind:innerHTML={$cvStore.email}></span>
  </span>
  <span class="flex items-center gap-2 text-sm">
    <Icon name="phone" />
    <span class="editable" contenteditable="true" use:plaintextPaste bind:innerHTML={$cvStore.phone}></span>
  </span>
  <span class="flex items-center gap-2 text-sm">
    <Icon name="pin" />
    <span class="editable" contenteditable="true" use:plaintextPaste bind:innerHTML={$cvStore.location}></span>
  </span>
</div>

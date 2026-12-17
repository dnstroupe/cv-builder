<script>
  import { cvStore } from '$lib/stores/cvStore';
  import { plaintextPaste } from '$lib/actions/plaintextPaste.js';

  export let align = 'center'; // 'center' | 'left'
  export let nameClass = 'text-2xl font-bold';
  export let titleClass = 'text-lg opacity-70 font-normal';
</script>

<div class={align === 'center' ? 'text-center' : ''}>
  <h1 class="editable {nameClass} m-0" contenteditable="true" use:plaintextPaste bind:innerHTML={$cvStore.name}></h1>
  <h2 class="editable {titleClass} m-0" contenteditable="true" use:plaintextPaste bind:innerHTML={$cvStore.title}
    style="color: {$cvStore.headerColor};"></h2>
</div>

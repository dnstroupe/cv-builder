<script>
  // Renders the CV's sections in the user's chosen order, skipping hidden
  // ones and any the template draws elsewhere (e.g. a sidebar).
  import { cvStore } from '$lib/stores/cvStore';
  import SectionBlock from './SectionBlock.svelte';

  export let exclude = [];
  // Set the short sections that end the CV side by side in columns, as
  // full-width templates did before sections became reorderable.
  export let gridTail = false;

  const SHORT = ['skills', 'languages', 'certifications'];

  $: ids = $cvStore.sectionOrder.filter(
    (id) => !exclude.includes(id) && !$cvStore.hiddenSections.includes(id)
  );
  $: tailStart = gridTail ? trailingShort(ids) : ids.length;
  $: head = ids.slice(0, tailStart);
  $: tail = ids.slice(tailStart);

  function trailingShort(list) {
    let i = list.length;
    while (i > 0 && SHORT.includes(list[i - 1])) i--;
    // A single trailing section gains nothing from columns.
    return list.length - i >= 2 ? i : list.length;
  }
</script>

{#each head as id (id)}
  <SectionBlock {id} />
{/each}
{#if tail.length}
  <div class="grid gap-x-8 gap-y-4" style="grid-template-columns: repeat({tail.length}, minmax(0, 1fr));">
    {#each tail as id (id)}
      <SectionBlock {id} />
    {/each}
  </div>
{/if}

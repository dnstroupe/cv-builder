<script>
  import SectionHeading from './SectionHeading.svelte';
  export let title = '';
</script>

<section class="cv-section">
  <SectionHeading>
    <slot name="title">{title}</slot>
  </SectionHeading>
  <slot></slot>
</section>

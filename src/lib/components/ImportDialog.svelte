<script>
  import { base } from '$app/paths';
  // Import resume JSON (e.g. written by an AI assistant), and copy the
  // current resume out as JSON or as a link.
  import { importCv, exportCv, currentShareLink } from '$lib/agent/cvBridge.js';
  import { aiPrompt } from '$lib/agent/docs.js';
  import Icon from './Icon.svelte';

  let dialog;
  let json = '';
  let error = '';
  let copied = '';

  export function open() {
    error = '';
    copied = '';
    dialog.showModal();
  }

  function close() {
    dialog.close();
  }

  function load() {
    const result = importCv(json);
    if (!result.ok) {
      error = result.error;
      return;
    }
    json = '';
    close();
  }

  async function copy(what) {
    const text =
      what === 'prompt' ? aiPrompt
      : what === 'json' ? JSON.stringify(exportCv(), null, 2)
      : currentShareLink();
    try {
      await navigator.clipboard.writeText(text);
      copied = what;
      setTimeout(() => (copied === what ? (copied = '') : null), 2000);
    } catch {
      error = "Couldn't copy to the clipboard. Your browser may have blocked it.";
    }
  }
</script>

<!-- Clicking the backdrop closes the dialog; Esc and the × button do too. -->
<!-- svelte-ignore a11y-click-events-have-key-events a11y-no-noninteractive-element-interactions -->
<dialog
  bind:this={dialog}
  class="no-print w-[min(560px,calc(100vw-24px))] rounded-2xl p-0 border border-line shadow-[0_24px_64px_rgba(21,23,26,.3)] bg-paper text-ink backdrop:bg-black/40"
  aria-labelledby="import-title"
  on:click={(e) => e.target === dialog && close()}
>
  <div class="p-5 flex flex-col gap-5">
    <div class="flex items-start justify-between gap-3">
      <div>
        <h2 id="import-title" class="font-display text-2xl font-extrabold tracking-[-0.02em]">Import your resume</h2>
        <p class="text-[13px] text-muted mt-0.5">Paste resume data in JSON, for example written by ChatGPT, Claude or Gemini.</p>
      </div>
      <button class="btn btn-ghost w-10 h-10 px-0 shrink-0" on:click={close} aria-label="Close">×</button>
    </div>

    <div class="flex gap-3 p-3.5 rounded-xl bg-sand text-[13px] leading-normal">
      <span class="text-brand-dark mt-0.5 shrink-0"><Icon name="pencil" size={18} /></span>
      <div class="flex flex-col gap-2">
        <span><strong>Let an AI write it.</strong> Copy this prompt into your AI assistant, add your details or old resume, then paste its JSON answer below.</span>
        <span class="flex flex-wrap items-center gap-2">
          <button class="btn btn-quiet h-9 text-[13px]" on:click={() => copy('prompt')}>{copied === 'prompt' ? 'Copied' : 'Copy AI prompt'}</button>
          <a href="{base}/ai" class="text-brand-dark underline underline-offset-2">How it works</a>
        </span>
      </div>
    </div>

    <label class="flex flex-col gap-2">
      <span class="panel-label">Resume JSON</span>
      <textarea
        id="cv-import-json"
        bind:value={json}
        rows="9"
        spellcheck="false"
        placeholder={'{ "cv": { "name": "Jane Doe", "title": "Data Analyst", ... } }'}
        class="w-full rounded-[10px] border border-line-strong bg-paper p-2.5 font-mono text-xs text-ink"
      ></textarea>
    </label>
    {#if error}<p class="text-red-600 text-[13px] -mt-3" role="alert">{error}</p>{/if}

    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex flex-wrap gap-2">
        <button class="btn btn-quiet h-10 text-[13px]" on:click={() => copy('json')}>{copied === 'json' ? 'Copied' : 'Copy current as JSON'}</button>
        <button class="btn btn-quiet h-10 text-[13px]" on:click={() => copy('link')}>{copied === 'link' ? 'Copied' : 'Copy link to this CV'}</button>
      </div>
      <button id="cv-import-load" class="btn btn-primary h-10 text-sm font-semibold" on:click={load} disabled={!json.trim()}>Load resume</button>
    </div>
    <p class="text-xs text-muted -mt-2">Loading replaces the resume on the page. You can undo it right after.</p>
  </div>
</dialog>

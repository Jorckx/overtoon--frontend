<script lang="ts">
  import type { Snippet } from 'svelte';
  import { slide, fade } from 'svelte/transition';

  type Props = {
    options: string[];
    selected?: string[];
    label: string;
    allLabel: string;
    hideAll?: boolean;
    single?: boolean;
    /** rendered next to the toggle, e.g. a search field */
    aside?: Snippet;
    /** whether the list is expanded (bindable, so the page can react) */
    open?: boolean;
  };

  let { options, selected = $bindable([]), label, allLabel, hideAll, single = false, aside, open = $bindable(false) }: Props = $props();

  const selectClass = 'text-main lowercase font-normal leading-normal px-sm cursor-pointer bg-transparent  focus-visible:outline-none focus-visible:underline';
  const optionClass = [selectClass, 'w-auto text-black/35 hover:text-black aria-pressed:text-black text-intro font-tz'];
  const isEmpty = $derived(selected.length === 0);

  let root = $state<HTMLElement>();
  let trigger = $state<HTMLButtonElement>();

  const close = () => {
    open = false;
    trigger?.focus();
  };

  const pick = (option: string) => {
    if (single) {
      selected = [option];
      close();
    } else {
      selected = selected.includes(option) ? selected.filter((o) => o !== option) : [...selected, option];
    }
  };

  const handleReset = () => {
    selected = [];
    close();
  };
</script>

<svelte:window
  onclick={(e) => {
    if (open && !root?.contains(e.target as Node)) open = false;
  }}
  onkeydown={(e) => {
    if (open && e.key === 'Escape') close();
  }}
/>

{#if options.length > 1}
  <div bind:this={root} class={["w-full flex flex-col", open ? 'open' : '']}>
      <!-- toggle + aside (e.g. search) side by side -->
      <div class="lg:gap-main gap-main grid grid-cols-2 w-full lg:grid-cols-[minmax(0,1fr)_var(--sidebar-w-inner)]">
        <button
          bind:this={trigger}
          type="button"
          class={[selectClass, 'lg:border-t-2 border-t-4 lg:border-r-2 font-tz justify-center flex py-sm text-intro', open ? 'lg:border-t-6' : '']}
          aria-expanded={open}
          onclick={() => (open = !open)}
        >
          {open ? '↓' : '↑'}&nbsp;filter by year
        </button>
        {#if aside}
            <div class={['border-l-0 lg:border-t-2 border-t-4', open ? 'lg:border-t-6 lg:border-b-6 border-b-4' : '']}>{@render aside()}</div>
        {/if}
      </div>
    <!-- list: expands the banner upwards -->
    {#if open}
      <div transition:slide={{ duration: 400 }} class="lg:w-(--page-w-inner) lg:border-r-2">
        <ul
          aria-label={label}
          class=" max-h-[50dvh] py-md overflow-y-auto overscroll-contain columns-4 w-fit gap-x-sm gap-y-0 leading-none "
        >
          {#if !hideAll}
            <li in:fade|global={{ duration: 200 }}>
              <button type="button" class={optionClass} aria-pressed={isEmpty} onclick={handleReset}>
                {allLabel}
              </button>
            </li>
          {/if}
          {#each options as option, i (option)}
            <li in:fade|global={{ duration: 200, delay: 30 * i }}>
              <button type="button" class={optionClass} aria-pressed={selected.includes(option)} onclick={() => pick(option)}>
                {option}
              </button>
            </li>
          {/each}
        </ul>
      </div>
    {/if}


  </div>
{/if}

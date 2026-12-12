<script lang="ts">
  import { slide, fade } from 'svelte/transition';

  type Props = {
    options: string[];
    selected?: string[];
    label: string;
    allLabel: string;
    hideAll?: boolean;
    single?: boolean;
    /** optional name search row under the list (bindable, debounced) */
    search?: string;
    searchLabel?: string;
    /** whether the list is expanded (bindable, so the page can react) */
    open?: boolean;
  };

  let { options, selected = $bindable([]), label, allLabel, hideAll, single = false, search = $bindable(), searchLabel = 'search', open = $bindable(false) }: Props = $props();

  const selectClass = 'text-main lowercase font-normal leading-normal px-sm cursor-pointer bg-transparent border-none focus-visible:outline-none focus-visible:underline';
  const optionClass = [selectClass, 'w-auto text-black/35 hover:text-black aria-pressed:text-black text-intro font-marfa! font-bold!'];
  const isEmpty = $derived(selected.length === 0);

  let root = $state<HTMLElement>();
  let trigger = $state<HTMLButtonElement>();

  // search: debounce typing into one update per pause
  let draft = $state(search ?? '');
  let lastSent = search ?? '';
  let timer: ReturnType<typeof setTimeout>;
  const queue = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      lastSent = draft;
      search = draft;
    }, 250);
  };
  // external change (e.g. Back button): sync, but never clobber what's being typed
  $effect(() => {
    const s = search ?? '';
    if (s !== lastSent) {
      lastSent = s;
      draft = s;
    }
  });
  const hasSearch = $derived(!!search?.trim());
  const status = $derived([...selected, ...(hasSearch ? [`“${search!.trim()}”`] : [])].join(', '));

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
      <!-- toggle -->
      <button
        bind:this={trigger}
        type="button"
        class={[selectClass, 'w-full font-tz justify-center flex py-sm text-md lg:text-intro']}
        aria-expanded={open}
        onclick={() => (open = !open)}
      >
        <!-- {open ? '↓' : '↑'}&nbsp;filter{status ? `: ${status}` : ' residents'} -->
        {open ? '↓' : '↑'}&nbsp;filter residents
      </button>
    <!-- list: expands the banner upwards -->
    {#if open}
      <div transition:slide={{ duration: 400 }}>
        <ul
          aria-label={label}
          class="bg-(--thm) max-h-[50dvh] py-md overflow-y-auto overscroll-contain flex flex-row justify-center flex-wrap gap-x-1 gap-y-0 leading-none border-t-2"
        >
          {#if !hideAll}
            <li in:fade|global={{ duration: 200 }}>
              <button type="button" class={optionClass} aria-pressed={isEmpty} onclick={handleReset}>
                {allLabel}
              </button>
            </li>
          {/if}
          {#each options as option, i (option)}
            <li in:fade|global={{ duration: 200, delay: 50 * i }}>
              <button type="button" class={optionClass} aria-pressed={selected.includes(option)} onclick={() => pick(option)}>
                {option}
              </button>
            </li>
          {/each}
        </ul>
        <!-- SEARCH -->
        {#if search !== undefined}
          <div class="border-t-2 px-sm justify-center py-sm bg-(--thm)">
            <input
              type="search"
              bind:value={draft}
              oninput={queue}
              placeholder={searchLabel}
              aria-label={searchLabel}
              autocomplete="off"
              onkeydown={(e) => e.key === 'Enter' && close()}
              class="w-full bg-transparent font-tz py-main text-center text-md lg:text-intro font-bold focus-visible:outline-none placeholder:text-black/35"
            />
          </div>
        {/if}
      </div>
    {/if}


  </div>
{/if}

<style lang="postcss">
  @reference '#lib/styles/app.css';

  .open{
      @apply shadow-2xl shadow-white/25;
  }
</style>

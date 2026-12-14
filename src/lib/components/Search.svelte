<script lang="ts">
  type Props = { value?: string; label?: string };
  let { value = $bindable(''), label = 'search' }: Props = $props();

  // debounce typing into one update per pause
  let draft = $state(value);
  let lastSent = value;
  let timer: ReturnType<typeof setTimeout>;
  const queue = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      lastSent = draft;
      value = draft;
    }, 250);
  };
  // external change (e.g. Back button): sync, but never clobber what's being typed
  $effect(() => {
    if (value !== lastSent) {
      lastSent = value;
      draft = value;
    }
  });
</script>

<input
  type="search"
  bind:value={draft}
  oninput={queue}
  placeholder={label}
  aria-label={label}
  autocomplete="off"
  onkeydown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
  class="w-full h-full bg-transparent font-tz text-center text-intro leading-none py-sm focus-visible:outline-none placeholder:text-black/35"
/>

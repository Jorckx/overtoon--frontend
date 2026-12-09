<script lang="ts">
  type Props = {
    options: string[];
    selected?: string[];
    label: string;
    allLabel: string;
    hideAll?: boolean;
    single?: boolean;
  };

  let { options, selected = $bindable([]), label, allLabel, hideAll, single = false }: Props = $props();

  const selectClass = 'lowercase font-bold leading-normal px-lg cursor-pointer bg-transparent border-none focus-visible:outline-none';
  const isEmpty = $derived(selected.length === 0);

  const handleReset = () => {
    selected = [];
  };
</script>

{#if options.length > 1}
  {#if !hideAll}
    <!-- reset -->
    <button type="button" class={[selectClass, 'border-r-2']} style:border-right="solid 2px" aria-pressed={isEmpty} onclick={handleReset}>
      {allLabel}
    </button>
    <!-- select -->
    <label class="flex justify-center py-sm">
      <span class="sr-only">{label}</span>
      {#if single}
        <select
          class={[selectClass, isEmpty && 'text-black/35']}
          value={selected[0] ?? ''}
          onchange={(e) => {
            const v = e.currentTarget.value;
            selected = v ? [v] : [];
          }}
        >
          <option value="" disabled>{label}</option>
          {#each options as option (option)}
            <option value={option}>{option}</option>
          {/each}
        </select>
      {:else}
        <select class={[selectClass, isEmpty && 'text-black/35']} multiple size={Math.min(options.length, 6)} bind:value={selected}>
          {#each options as option (option)}
            <option value={option}>{option}</option>
          {/each}
        </select>
      {/if}
    </label>
  {/if}
{/if}

<style>
  @reference '#lib/styles/app.css';

  * {
    @apply font-tz;
  }

  option {
    color: inherit;
  }
</style>

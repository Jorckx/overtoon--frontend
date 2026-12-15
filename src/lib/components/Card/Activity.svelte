<script lang="ts">
   	import { formatPeriod } from '#lib/utils/formatPeriod.js';
   	import { formatDate, DATE_FORMATS } from '#lib/utils/formatDate.js';
    let {item} = $props()
</script>
{#snippet title()}
    <!-- title + subtitle -->
    <h3 class="text-md font-tz text-balance leading-tight">{item.title}</h3>
    <h4 class="text-md text-black/35 font-tz text-balance leading-tight mb-0">{item.subtitle}</h4>
{/snippet}

{#snippet dates()}
<!-- Date -->
<div class="flex flex-col justify-start">
    <!-- <p class="font-bold leading-snug text-left">{item.eventtype}</p> -->
    {#if item.end}
    <time class="font-marfa font-bold text-intro text-balance text-black leading-snug">
        {formatPeriod(item)}
    </time>
    {:else if item.start}
    <time class="font-marfa font-bold text-intro text-balance text-black leading-snug">
        {formatDate(item.start, DATE_FORMATS.compact)}
    </time>
    {/if}
</div>
{/snippet}

<a href={item.id} class="card" data-sveltekit-preload-data="tap">
    <!-- INFO -->
    <div class="card-date">
        {@render dates()}
        <!-- {#if item.eventtype}
            <p class=" text-black/35 font-bold text-intro hyphens-none leading-snug">{item.eventtype}</p>
        {/if} -->
    </div>
    <div class="card-info">
        {@render title()}
        {#if item.location}
            <p class=" text-black/35 text-intro border-t mt-1 pt-1 border-black/10 w-fit font-tz-mono font-normal text-balance hyphens-none leading-snug">{item.location}</p>
        {/if}
    </div>
</a>

<style>
   	@reference '#lib/styles/app.css';
    .card {
        @apply grid items-end mt-0 relative grid-cols-1 max-lg:grid-rows-[auto_minmax(0,1fr)] lg:grid-cols-[var(--sidebar-w-inner)_minmax(0,3fr)] gap-x-main w-full;
    }
    .card-date {
        @apply lg:border-b-2 border-black pb-sm pt-md h-full flex gap-x-main items-end max-lg:justify-end;
    }
    .card-info {
        @apply border-b-2 border-black group-hover:border-black/50 duration-300  pb-sm lg:mt-lg flex flex-col;
    }
</style>

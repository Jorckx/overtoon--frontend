<script lang="ts">
    import Image from '#lib/components/Image.svelte'
   	import { formatPeriod } from '#lib/utils/formatPeriod.js';
   	import { formatDate, DATE_FORMATS } from '#lib/utils/formatDate.js';
	import { resolve } from '$app/paths';

    let {item} = $props()
</script>
{#snippet title()}
    <!-- title + dates -->
    <h3 class="text-md font-tz text-balance leading-tight">{item.title}</h3>
    <h4 class="text-md text-black/35 font-tz text-balance leading-tight mb-0">{item.subtitle}</h4>
    <!-- location -->

{/snippet}
{#snippet specs()}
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

<!-- <a href={item.id} class="grid relative grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,calc(var(--sidebar-w)-var(--spacing-main)*2))] gap-x-main w-full"> -->
<a href={item.id} class="card" data-sveltekit-preload-data="tap">
    <!-- INFO -->
    <div class="card-date">
        {@render specs()}
    </div>
    <div class="card-info">
        {@render title()}
        {#if item.location}
            <p class=" text-black/35 text-intro border-t mt-1 pt-1 border-black/10 w-fit font-marfa font-normal text-balance hyphens-none leading-snug">{item.location}</p>
        {/if}
    </div>
    <!-- PROJECTS (hidden on mobile) -->
</a>

<style>
   	@reference '#lib/styles/app.css';
    .card {
        @apply grid items-end mt-0 relative grid-cols-1 max-lg:grid-rows-2 lg:grid-cols-[var(--sidebar-w-inner)_minmax(0,3fr)] gap-x-main w-full;
    }
    .card-date {
        @apply lg:border-b-2 border-black pb-sm pt-md flex flex-col gap-0.5 justify-end h-full;
    }
    .card-info {
        @apply border-b-2 border-black group-hover:border-black/50 duration-300  pb-sm pt-lg flex flex-col;
    }
</style>

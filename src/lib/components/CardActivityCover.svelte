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
    <h2 class="text-md text-black/35 font-tz text-balance leading-tight mb-0">{item.subtitle}</h2>

{/snippet}
{#snippet specs()}
    <!-- Date -->
    <div class="flex flex-col justify-start">
    <!-- <p class="font-bold leading-snug text-left">{item.eventtype}</p> -->
    {#if item.end}
    <time class="font-marfa font-bold  text-base text-balance text-black leading-snug">
        {formatPeriod(item)}
    </time>
    {:else if item.start}
    <time class="font-marfa font-bold  text-base text-balance text-black leading-snug">
        {formatDate(item.start, DATE_FORMATS.compact)}
    </time>
    {/if}
    </div>
    <!-- location -->
    {#if item.location}
    <p class=" text-black/35 font-tz font-normal text-balance hyphens-none leading-snug">{item.location}</p>
    {/if}
{/snippet}

<!-- <a href={item.id} class="grid relative grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,calc(var(--sidebar-w)-var(--spacing-main)*2))] gap-x-main w-full"> -->
<a href={item.id} class="grid items-end mt-0 relative grid-cols-1 max-lg:grid-rows-2 lg:grid-cols-[1fr_1fr_minmax(0,3fr)] gap-x-0 w-full">
    <!-- INFO -->
    <div class="lg:border-b-6 border-black pb-main flex flex-col gap-0.5 justify-end h-full">
        {@render specs()}
    </div>
    <figure class="lg:border-b-6 border-black pt-main">
        <Image image={item.cover} ratio="1" maxh="25vh"/>
    </figure>
    <div class="pl-main border-b-6 border-black  pb-main flex flex-col">
        {@render title()}
    </div>
    <!-- PROJECTS (hidden on mobile) -->
</a>

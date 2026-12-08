<script lang="ts">
    import Image from '#lib/components/Image.svelte'
    import { localizeHref } from '#lib/paraglide/runtime.js';
   	import { formatDate, DATE_FORMATS } from '#lib/utils/formatDate.js';
   	import { formatPeriod } from '#lib/utils/formatPeriod.js';
    import { resolve } from '$app/paths';

    // height: 'h-full' fills its parent (Swiper slide); pass e.g. 'h-[50vh]' outside a swiper
    let {item, archive = false} = $props()
</script>

<figure class="relative bg-linear-to-tl from-(--thm) to-transparent">
    <a href={resolve(localizeHref(item.id))} class="flex flex-col overflow-clip" >
        <!-- image -->
        <div class="card-image grow-0 min-h-0 overflow-clip" style="--fill-w:auto; --fill-h:100%">
            <Image image={item.cover} ratio="8/9" fit="cover"  />
        </div>

        <!-- info -->
        <div class="flex flex-col gap-main h-full shrink pb-lg w-full">
            <header class="artist-name" class:archive>
                <h3>{item.title}</h3>
            </header>
            <ul class="artist-latest">
                <li>
                    <time>{formatPeriod(item.periods[0])}</time>
                    {#if item.periods[0].residencetype}<span class="label">{item.periods[0].residencetype}</span>{/if}
                </li>
                {#if item.periods.slice(1).length}
                {#each item.periods.slice(1) as period, i (i)}
                <li>
                    <time class="text-black/35">{formatPeriod(period)}</time>
                    {#if period.residencetype}<span class="label">{period.residencetype}</span>{/if}
                </li>
                {/each}
                {/if}
            </ul>
        </div>
    </a>
</figure>

<style>
   	@reference '#lib/styles/app.css';
    .artist-name {
        @apply text-left pt-sm px-sm flex flex-col gap-3 border-t-6;
    }
    .artist-name > h3{
        @apply text-md font-tz min-w-full text-balance leading-none mb-0;
    }
    .artist-name.archive > h3{
        @apply text-intro;
    }
    .artist-latest > li {
        @apply
            px-sm
            font-marfa text-sm text-balance leading-snug text-black
            flex gap-2 items-start justify-start;
    }
    .artist-latest > li > time{
        @apply font-bold;
    }
</style>

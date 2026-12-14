<script lang="ts">
    import Image from '#lib/components/Image.svelte'
    import { localizeHref } from '#lib/paraglide/runtime.js';
   	import { formatDate, DATE_FORMATS } from '#lib/utils/formatDate.js';
   	import { formatPeriod } from '#lib/utils/formatPeriod.js';

    // height: 'h-full' fills its parent (Swiper slide); pass e.g. 'h-[50vh]' outside a swiper
    let {item, archive = false, ratio = "8/9"} = $props()

    // One row per year. The first period is written out fully; later periods
    // in an already-shown year merge their residency types into that row.
    type Row = { label: string; types: string[] };
    const rows = $derived.by(() => {
        const byYear = new Map<string, Row>();
        const out: Row[] = [];
        (item.periods ?? []).forEach((period, i) => {
            const year = period.start ? formatDate(period.start, DATE_FORMATS.year) : '';
            let row: Row | undefined = year ? byYear.get(year) : undefined;
            if (!row) {
                if (i > 0 && !year) return;
                row = { label: i === 0 && !period.yearonly ? formatPeriod(period) : year, types: [] };
                out.push(row);
                if (year) byYear.set(year, row);
                if (i === 0 && period.end) byYear.set(formatDate(period.end, DATE_FORMATS.year), row);
            }
            if (period.residencetype && !row.types.includes(period.residencetype)) {
                row.types.push(period.residencetype);
            }
        });
        return out;
    });
</script>

<figure class="card-wrapper" class:archive>
    <a href={localizeHref(item.id)} class="flex flex-col overflow-clip" data-sveltekit-preload-data="tap">
        <!-- image -->
        <div class="card-image grow-0 min-h-0 overflow-clip" style="--fill-w:auto; --fill-h:100%">
            <Image image={item.cover} ratio={ratio} fit="cover"  />
        </div>

        <!-- info -->
        <div class="card-info">
            <header class="artist-name">
                <h3>{item.title}</h3>
            </header>
            <ul class="artist-latest">
                {#each rows.slice(0, 5) as row, i (i)}
                    <li class:dim={i > 0} class="dim-{i}">
                    {#if row.label}<time>{row.label}</time>{/if}
                    {#if row.types.length}<span>{row.types.join(', ')}</span>{/if}
                </li>
                {/each}
                <!-- <li>
                    {#if rows[0]?.label}<time>{rows[0].label}</time>{/if}
                    {#if rows[0]?.types.length}<span>{rows[0].types.join(', ')}</span>{/if}
                </li>
                <li class="opacity-35" class:hasdate={rows[1]}>
                    {#if rows[1]?.label}<time>{rows[1].label}</time>{/if}
                    {#if rows[1]?.types.length}<span>{rows[1].types.join(', ')}</span>{/if}
                </li>
                <li class="opacity-15" class:hasdate={rows[2]}>
                    {#if rows[2]?.label}<time>{rows[2].label}</time>{/if}
                    {#if rows[2]?.types.length}<span>{rows[2].types.join(', ')}</span>{/if}
                </li>
                <li class="opacity-5" class:hasdate={rows[3]}>
                    {#if rows[3]?.label}<time>{rows[3].label}</time>{/if}
                    {#if rows[3]?.types.length}<span>{rows[3].types.join(', ')}</span>{/if}
                </li> -->
            </ul>
        </div>
    </a>
</figure>

<style>
   	@reference '#lib/styles/app.css';
    .card-wrapper {
        @apply relative lg:bg-linear-to-l from-(--thm) to-transparent pb-md;
    }
    .artist-name {
        @apply text-left pt-sm lg:px-sm flex flex-col gap-3 lg:border-t-6 border-t-4;
    }
    .artist-name > h3{
        @apply text-md font-tz min-w-full text-balance leading-none mb-sm;
    }

    .artist-latest span{
        @apply hidden lg:block font-normal;
    }
    .artist-latest > li {
        @apply
            lg:px-sm min-h-[1.5em] font-marfa font-bold text-sm text-balance leading-snug text-black
            not-first:border-t border-black/5
            flex flex-wrap gap-2 items-start justify-start;
    }
    /*.artist-latest > li.hasdate {
        @apply not-first:border-t border-black/5;
    }*/
    .artist-latest > li.dim {
        @apply text-black/35;
    }
    .artist-latest > li.dim-3 {
        @apply text-black/22;
    }
    .artist-latest > li.dim-4 {
        @apply text-black/12;
    }
    .artist-latest > li.dim-4 {
        @apply after:content-['…'] w-full grow shrink-0 font-normal;
    }
    /*.artist-latest > li > time{
        @apply font-bold;
    }
    .card-info {
        @apply flex flex-col gap-2 lg:gap-sm h-full shrink pb-md w-full;
    }*/

    /* archive */
    .card-wrapper.archive .card-info > *{
        @apply lg:px-sm!;
    }
    .card-wrapper.archive .artist-name > h3{
        @apply lg:text-base text-intro leading-tight;
    }
    .card-wrapper.archive .artist-name,
    .card-wrapper.archive .artist-latest li {
        @apply px-0;
    }
    .card-wrapper.archive .artist-latest li {
        @apply text-xs lg:text-sm;
    }
</style>

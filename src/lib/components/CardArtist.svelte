<script lang="ts">
    import Image from '#lib/components/Image.svelte'
    import { localizeHref } from '#lib/paraglide/runtime.js';
   	import { formatDate, DATE_FORMATS } from '#lib/utils/formatDate.js';
   	import { formatPeriod } from '#lib/utils/formatPeriod.js';

    // height: 'h-full' fills its parent (Swiper slide); pass e.g. 'h-[50vh]' outside a swiper
    let {item, archive = false} = $props()
</script>

<figure class="relative lg:bg-linear-to-tl from-(--thm) to-transparent">
    <a href={localizeHref(item.id)} class="flex flex-col overflow-clip" data-sveltekit-preload-data="tap">
        <!-- image -->
        <div class="card-image grow-0 min-h-0 overflow-clip" style="--fill-w:auto; --fill-h:100%">
            <Image image={item.cover} ratio="8/9" fit="cover"  />
        </div>

        <!-- info -->
        <div class="flex flex-col gap-2 lg:gap-sm h-full shrink pb-md w-full">
            <header class="artist-name" class:archive>
                <h3>{item.title}</h3>
            </header>
            <ul class="artist-latest">
                {#each item.periods as period, i (i)}
                <li>
                    <time class="text-black/{i == 0 ? 100 : 35}">
                        {#if i === 0 && !period.yearonly}
                            <!-- {formatPeriod(period)} -->
                            {formatDate(period.start, DATE_FORMATS.year)}
                        {:else}
                            {formatDate(period.start, DATE_FORMATS.year)}
                        {/if}
                    </time>
                    {#if period.residencetype}<span class="text-black/{i == 0 ? 100 : 35}">{period.residencetype}</span>{/if}
                </li>
                {/each}
            </ul>
        </div>
    </a>
</figure>

<style>
   	@reference '#lib/styles/app.css';
    .artist-name {
        @apply text-left pt-sm px-sm flex flex-col gap-3 lg:border-t-6 border-t-4;
    }
    .artist-name > h3{
        @apply text-md font-tz min-w-full text-balance leading-none mb-0;
    }
    .artist-name.archive > h3{
        @apply text-intro;
    }
    .artist-latest > li {
        @apply
            px-sm font-marfa text-sm text-balance leading-snug text-black
            not-first:border-t  border-black/5
            flex gap-2 items-start justify-start;
    }
    .artist-latest > li > time{
        @apply font-bold;
    }
</style>

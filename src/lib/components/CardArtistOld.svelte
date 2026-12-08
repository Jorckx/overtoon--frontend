<script lang="ts">
    import Image from '#lib/components/Image.svelte'
    import { localizeHref } from '#lib/paraglide/runtime.js';
   	import { formatDate, DATE_FORMATS } from '#lib/utils/formatDate.js';
   	import { formatPeriod } from '#lib/utils/formatPeriod.js';

    // height: 'h-full' fills its parent (Swiper slide); pass e.g. 'h-[50vh]' outside a swiper
    let {item, height = 'h-full', masked = false, ratio = "inherit"} = $props()
</script>

<figure class="relative bg-linear-to-tl from-(--thm) to-transparent">
    <a href={localizeHref(item.id)} class="grid grid-rows-[minmax(0,2fr)_minmax(0,1fr)] overflow-clip {height} items-start" >
        <div class="card-image h-full min-h-0 overflow-clip" style="--fill-w:auto; --fill-h:100%">
            <Image image={item.cover} {masked} {ratio} fit="cover"  />
        </div>
        <!-- <div class="period">
            <time>{formatPeriod(item.periods[0])}</time>
            {#if item.periods[0].residencetype}<span class="label">{item.periods[0].residencetype}</span>{/if}
        </div> -->
        <div class="flex flex-col justify-start h-full pb-lg">
            <header class="artist-name">
                <h3 class="text-md font-tz min-w-full text-balance leading-none mb-0">{item.title}</h3>
            </header>
            <ul class="artist-periods">
            {#each item.periods as period, i (i)}
                <li>
                    <time class="font-bold">{formatPeriod(period)}</time>
                    {#if period.residencetype}<span class="label">&nbsp;&nbsp;{period.residencetype}</span>{/if}
                </li>
            {/each}
            </ul>
        </div>
    </a>
        <!-- Image: fills the row height, width follows the image ratio -->
</figure>

<style>
   	@reference '#lib/styles/app.css';
    .artist-name {
        @apply text-left pt-sm px-2 flex flex-col gap-3 mb-sm border-t-6;
    }
    .artist-periods {
        @apply px-2;
    }
    .artist-periods > li{
        @apply font-marfa text-sm justify-start  text-balance leading-tight text-black flex items-center;
    }
</style>

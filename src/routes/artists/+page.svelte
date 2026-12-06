<script lang="ts">
    // 1. internal
    import { page } from '$app/state';
	import reveal from "#lib/utils/reveal.js"
    import { filterByFields, getFieldValues } from '#lib/utils/filter/fieldFilter.js';
    import { artistFilter } from '#lib/utils/filter/filterContext.svelte.js';
	import { cardParams } from '#lib/utils/SwiperParams.js'

    // 1. components
	import CardRow from '#lib/components/CardArtistRow.svelte';
	import CardArtist from '#lib/components/CardArtist.svelte';
	import Swiper from '#lib/components/Swiper.svelte';
    import FilterSelect from '#lib/components/FilterSelect.svelte'
	// import Intro from '#lib/components/Intro.svelte';
	// import Sidebar from '#lib/components/Sidebar/index.svelte';

	// 4. filter
	artistFilter.set() // first set the artist filter
    let selections = artistFilter.get();
    const filtered = $derived(filterByFields(page.data.artists, selections));
    const hasFilter = $derived(selections.years.length > 0);
    const years = $derived(getFieldValues(page.data.artists ?? [], 'years').reverse()); // newest first
</script>

<!-- SNIPPETS -->
{#snippet card(artist)}
    <CardArtist item={artist}   />
{/snippet}
{#snippet row(artist)}
    <CardArtist item={artist} ratio="1"  />
    <!-- <CardRow item={artist} /> -->
{/snippet}

<!-- MARKUP -->

<article class="w-full min-w-0 grid grid-cols-1 p-main lg:p-0 {hasFilter ? '' : 'md:h-[calc(100dvh-var(--hh))] md:grid-rows-[minmax(0,1fr)]'}">
    <!-- filter -->
    <fieldset class="m-0 flex justify-center mx-main fixed border-t-2 bg-linear-to-r from-(--thm) via-white to-(--thm) bottom-0 left-0 right-0 z-200">
        <FilterSelect
            label="By year"
            allLabel="selection"
            options={years}
            single
            bind:selected={selections.years}
        />
    </fieldset>

    {#if !hasFilter}
        <!-- current -->
        <section class="w-full h-full min-h-0">
            <!-- filtered residents are defined in the root layout load -->
            <Swiper variant="cards" data={page.data.randomArtists}  height="100%" slide={card} params={cardParams} />
        </section>
    {:else}
        <!-- filtered grid -->
            <!-- <h1 class="mx-auto font-tz-mono text-intro sticky top-main z-800 my-lg">{selections.years}</h1> -->
        <section class="artists-grid min-h-[200vh]  lg:px-35 mb-lg">
            <ul class="gap-x-0.5 w-full lg:px-main grid lg:grid-cols-3 grid-cols-2  flex-wrap justify-start items-center-safe">
            {#each [...filtered, ...filtered,...filtered] as artist, i (i)}
                <li class="grow-0 h-full grid js:reveal reveal-right" use:reveal={{delay: i * 80, duration: '600ms', opacityDuration: '300ms'}}>
                    {@render row(artist)}
                </li>
            {/each}
            </ul>
        </section>
    {/if}
</article>

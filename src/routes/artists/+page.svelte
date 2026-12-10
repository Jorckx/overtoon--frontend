<script lang="ts">
    // 1. internal
   	import type { PageProps } from './$types';
    let { data }: PageProps = $props();

	import reveal from "#lib/utils/reveal.js"
    import { filterByFields, getFieldValues } from '#lib/utils/filter/fieldFilter.js';
    import { page } from '$app/state';
    import { goto } from '$app/navigation';
	import { cardParams } from '#lib/utils/SwiperParams.js'

    // 1. components
	import CardArtist from '#lib/components/Card/Artist.svelte';
	import Swiper from '#lib/components/Swiper.svelte';
    import FilterSelect from '#lib/components/FilterSelect.svelte'
	// import Footer from '#lib/components/Footer.svelte';

	// 4. filter: the URL (?year=2024) is the source of truth
    const selected = $derived(page.url.searchParams.getAll('year'));
    const filtered = $derived(filterByFields(data.filteredArtists, { years: selected }));
    const hasFilter = $derived(selected.length > 0);
    const years = $derived(getFieldValues(data.filteredArtists ?? [], 'years').reverse()); // newest first

    // keeps other params (e.g. the Kirby preview token)
    function setYears(years: string[]) {
        const url = new URL(page.url);
        url.searchParams.delete('year');
        years.forEach((year) => url.searchParams.append('year', year));
        goto(url, { reset: false }); // keep scroll position and focus
    }
</script>

<!-- SNIPPETS -->
{#snippet card(artist: artistType)}
    <CardArtist item={artist}  />
{/snippet}
{#snippet cardArchive(artist: artistType)}
    <CardArtist item={artist} archive  />
{/snippet}

<!-- MARKUP -->

<article class="w-full min-w-0 grid grid-cols-1 p-main lg:p-0 {hasFilter ? '' : 'md:h-[calc(100dvh-var(--hh))] md:grid-rows-[minmax(0,1fr)]'}">
    <!-- filter -->
    <fieldset class="m-0 flex justify-center mx-main fixed border-t-2 bg-linear-to-r from-(--thm) via-white to-(--thm) bottom-0 left-0 right-0 z-200">
        <FilterSelect
            label="filter by year"
            allLabel="selection"
            options={years}
            single
            bind:selected={() => selected, setYears}
        />
    </fieldset>

    {#if !hasFilter}
        <!-- current -->
        <section class="w-full h-full min-h-0">
            <!-- filtered residents are defined in the root layout load -->
            <Swiper variant="cards" data={data.pageData?.selection}  height="100%" slide={card} params={cardParams} />
        </section>
    {:else}
        <!-- filtered grid -->
        <h1 class="ft-title">{selected.join(', ')}</h1>
        <section class="artists-grid min-h-dvh  lg:px-35 mb-lg">
            <ul class="lg:gap-x-1.5 gap-x-1 w-full lg:px-main grid lg:grid-cols-4 grid-cols-2 items-center">
            {#each filtered as artist, i (i)}
                <li class="grow-0 h-full grid js:reveal" use:reveal={{delay: i * 100, duration: '0ms', opacityDuration: '600ms'}}>
                    {@render cardArchive(artist)}
                </li>
            {/each}
            </ul>
        </section>
    {/if}
</article>
<style lang="postcss">
   	@reference '#lib/styles/app.css';
    .ft-title {
        @apply
        font-tz-mono text-md sticky top-0 z-800 mt-md border-b-0
        mx-auto py-main w-(--sidebar-w-inner)
        /*bg-linear-to-b from-transparent to-(--thm)*/
        text-center;
    }
</style>

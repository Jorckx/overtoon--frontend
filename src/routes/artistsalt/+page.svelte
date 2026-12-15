<script lang="ts">
    // 1. internal
   	import type { PageProps } from './$types';
    let { data }: PageProps = $props();

	import reveal from "#lib/utils/reveal.js"
    import { filterByFields, getFieldValues } from '#lib/utils/filter/fieldFilter.js';
    import { shuffle } from '#lib/utils/shuffle.js';
    import { page } from '$app/state';
    import { goto } from '$app/navigation';
	import { cardParams, cardParamsAlt } from '#lib/utils/SwiperParams.js'

    // 1. components
	import CardArtist from '#lib/components/Card/Artist.svelte';
	import Swiper from '#lib/components/Swiper.svelte';
    import FilterSelect from '#lib/components/FilterSelect.svelte'
    import Search from '#lib/components/Search.svelte'
	// import { resolve } from '$app/paths';
	// import Footer from '#lib/components/Footer.svelte';

	// Cloudflare/Kirby cache the server-side shuffle, so reshuffle in the browser on every load
    let selection = $derived(data.pageData?.selection);
    $effect(() => {
        selection = shuffle(data.pageData?.selection ?? []);
    });

	// 4. filter: the URL (?year=2024) is the source of truth
    let selected = $derived(page.url.searchParams.getAll('year'));
    const query = $derived(page.url.searchParams.get('q') ?? '');
    // case- and accent-insensitive name match
    const norm = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
    const filtered = $derived(
        filterByFields(data.filteredArtists, { years: selected })
            .filter((artist) => norm(artist.title).includes(norm(query.trim())))
    );
    const hasFilter = $derived(selected.length > 0 || query.trim() !== '');
    const years = $derived(getFieldValues(data.filteredArtists ?? [], 'years').reverse()); // newest first

    // unfiltered view: one block per year, newest first
    const byYear = $derived(
        years
            .map((year) => ({ year, artists: filtered.filter((artist) => artist.years.includes(year)) }))
            .filter((group) => group.artists.length)
    );


    // always scroll to the top after a filter/search change; reset: false keeps focus so typing isn't interrupted
    async function navigate(url: URL, replace = false) {
        await goto(url, { replace, reset: false });
        window.scrollTo({ top: 0 });
    }

    // keeps other params (e.g. the Kirby preview token)
    function setYears(years: string[]) {
        const url = new URL(page.url.href);
        url.searchParams.delete('year');
        years.forEach((year) => url.searchParams.append('year', year));
        navigate(url);
    }
    function setQuery(q: string) {
        const url = new URL(page.url.href);
        if (q.trim()) url.searchParams.set('q', q.trim());
        else url.searchParams.delete('q');
        navigate(url, true); // typing shouldn't fill the history
    }
    let tth = $state(0)
    let filterOpen = $state(false); // dims the content while the filter is open

    const handleReset = () => {
      const url = new URL(page.url.href);
      url.searchParams.delete('year');
      url.searchParams.delete('q');
      navigate(url);
      filterOpen = false;
    };
</script>

<!-- SNIPPETS -->
{#snippet card(artist: artistType)}
    <CardArtist item={artist} ratio="1" />
{/snippet}
{#snippet cardArchive(artist: artistType)}
    <CardArtist item={artist} archive ratio="1" />
{/snippet}
{#snippet searchField()}
    <Search bind:value={() => query, setQuery} label="search residents" />
{/snippet}

<!-- MARKUP -->

<article class="w-full min-w-0 grid grid-cols-1 p-main lg:p-0 {hasFilter ? '' : 'md:h-[calc(100dvh-var(--hh))] md:grid-rows-[minmax(0,1fr)]'}" style:--tth="calc({tth}px + 6px)">
    <!-- filter -->
    <div class={["filter-wrapper", filterOpen ? 'open' : '']}>
        <div class="px-main">
            <!-- <fieldset class={["flex justify-center", filterOpen ? 'lg:border-t-0 border-t-0' : 'border-t-none']}> -->
            <fieldset class="flex justify-center">
            <FilterSelect
                label="filter by year"
                allLabel="show all"
                options={years}
                single
                bind:selected={() => selected, setYears}
                bind:open={filterOpen}
                aside={searchField}
            />
            </fieldset>
        </div>
    </div>

    <div>

    {#if !hasFilter}
        <h1 class="ft-title" bind:clientHeight={tth}>Artists</h1>
        <!-- current -->
        <div class={['artists-selection relative w-full h-full px-main transition-opacity duration-400', filterOpen && 'opacity-85']} style:--card-w="clamp(300px, 26%, 600px)">
            <!-- filtered residents are defined in the root layout load -->
            <Swiper infoString="A selection of our residents" variant="cards" nav={true} data={selection}  height="72%" slide={card} params={cardParamsAlt} />
        </div>
        <!-- each year -->
        {#each byYear as group (group.year)}
        <section class={['artists-grid transition-opacity duration-400', filterOpen && 'opacity-85']}>
            <h2 class="year-title">{group.year}</h2>
            <ul class="lg:gap-x-0 gap-x-main w-full grid grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(min(100%,250px),1fr))] items-center">
            {#each group.artists as artist, i (artist.id)}
                <li class="grow-0 h-full grid js:reveal" use:reveal={{delay: i * 50, duration: '600ms', opacityDuration: '600ms'}}>
                    {@render cardArchive(artist)}
                </li>
            {/each}
            </ul>
        </section>
        {:else}
            <p class="text-left font-tz-mono text-md text-black/35 py-sm border-b-6">no artists found…</p>
        {/each}
    {:else}
        <!-- filter title -->
        <button class="ft-title cursor-pointer text-[blue] group" onclick={handleReset} bind:clientHeight={tth}>artists: <span class="group-hover:line-through">{[...selected, ...(query.trim() ? [`${query.trim()} …`] : [])].join(', ')}</span></button>
        <section class={['artists-grid pt-md transition-opacity duration-400', filterOpen && 'opacity-85']}>
            <ul class="lg:gap-x-0 gap-x-main w-full grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 items-center">
            {#each filtered as artist, i (i)}
                <li class="grow-0 h-full grid js:reveal" use:reveal={{delay: i * 100, duration: '0ms', opacityDuration: '600ms'}}>
                    {@render cardArchive(artist)}
                </li>
            {/each}
            </ul>
            {#if !filtered.length}
                <p class="text-center font-tz-mono text-md text-black/35 py-sm border-b-6">no artists found…</p>
            {/if}
        </section>

    {/if}
    </div>
</article>
<style lang="postcss">
   	@reference '#lib/styles/app.css';
    .ft-title {
        @apply lg:fixed lg:top-(--hh-plus) right-main lg:w-(--sidebar-w-inner) w-full shrink-0 lg:border-b-6 border-b-4 py-main z-300 font-tz-mono lg:text-intro text-lg lowercase text-center text-pretty hyphens-none max-lg:leading-tight;

    }
    .artists-grid {
        @apply lg:w-(--page-w-inner) lg:mt-md first-of-type:mt-md lg:px-main;
    }
    .year-title {
        @apply lg:py-sm py-md font-tz-mono lg:text-intro text-md leading-none lg:text-left lg:border-b-6;
    }
    .filter-wrapper{
        @apply fixed bg-linear-to-r from-(--thm) via-white to-(--thm) bottom-0 left-0 right-0 z-1000;
    }
    .filter-wrapper.open{
        @apply from-(--thm)/85 via-white/85 to-(--thm)/85 backdrop-blur-xs;
    }
    .artists-selection{
        @apply lg:block hidden mt-sm;
        /*@apply after:content-[''] after:bg-linear-to-l after:from-white to-transparent after:absolute after:w-1/4 after:right-0 after:top-0 after:h-full after:z-100;*/
    }
</style>

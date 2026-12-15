<script lang="ts">
    // 1. internal
   	import type { PageProps } from './$types';
    let { data }: PageProps = $props();

	import reveal from "#lib/utils/reveal.js"
    import { filterByFields, getFieldValues } from '#lib/utils/filter/fieldFilter.js';
    import { shuffle } from '#lib/utils/shuffle.js';
    import { page } from '$app/state';
    import { goto } from '$app/navigation';
	import { cardParams } from '#lib/utils/SwiperParams.js'

    // 1. components
	import CardArtist from '#lib/components/Card/Artist.svelte';
	import Swiper from '#lib/components/Swiper.svelte';
    import FilterSelect from '#lib/components/FilterSelect.svelte'
    import Search from '#lib/components/Search.svelte'
	// import { resolve } from '$app/paths';
	// import Footer from '#lib/components/Footer.svelte';

	// 4. filter: the URL (?year=2024) is the source of truth
    // Cloudflare/Kirby cache the server-side shuffle, so reshuffle in the browser on every load
    let selection = $derived(data.pageData?.selection);
    $effect(() => {
        selection = shuffle(data.pageData?.selection ?? []);
    });

    const selected = $derived(page.url.searchParams.getAll('year'));
    const query = $derived(page.url.searchParams.get('q') ?? '');
    // case- and accent-insensitive name match
    const norm = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
    const filtered = $derived(
        filterByFields(data.filteredArtists, { years: selected })
            .filter((artist) => norm(artist.title).includes(norm(query.trim())))
    );
    const hasFilter = $derived(selected.length > 0 || query.trim() !== '');
    const years = $derived(getFieldValues(data.filteredArtists ?? [], 'years').reverse()); // newest first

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
    <CardArtist item={artist}  />
{/snippet}
{#snippet searchField()}
    <Search bind:value={() => query, setQuery} label="search residents" />
{/snippet}
{#snippet cardArchive(artist: artistType)}
    <CardArtist item={artist} archive  />
{/snippet}

<!-- MARKUP -->

<article class="w-full min-w-0 grid grid-cols-1 p-main lg:p-0 {hasFilter ? '' : 'md:h-[calc(100dvh-var(--hh))] md:grid-rows-[minmax(0,1fr)]'}" style:--tth="{tth}px">
    <!-- filter -->
    <div class={["filter-wrapper", filterOpen ? 'open' : '']}>
        <div class="px-main">
            <!-- <fieldset class={["flex justify-center", filterOpen ? 'lg:border-t-0 border-t-0' : 'border-t-none']}> -->
            <fieldset class="flex justify-center">
            <FilterSelect
                label="filter by year"
                allLabel="selected"
                options={years}
                single
                bind:selected={() => selected, setYears}
                bind:open={filterOpen}
                aside={searchField}
            />
            </fieldset>
        </div>
    </div>

    {#if !hasFilter}
        <h1 class={["ft-title", !filterOpen ? "text-white mix-blend-difference contrast-100" : ""]} bind:clientHeight={tth} >selected artists</h1>
        <!-- current -->
        <section class={['w-full h-full min-h-0 transition-opacity duration-400', filterOpen && 'opacity-85']}>
            <!-- filtered residents are defined in the root layout load -->
            <Swiper variant="cards" data={selection}  height="100%" slide={card} params={cardParams} />
        </section>
        {:else}
            <!-- filter title -->
            <button class="ft-title cursor-pointer text-[blue] group" onclick={handleReset} bind:clientHeight={tth}>artists: <span class="group-hover:line-through">{[...selected, ...(query.trim() ? [`${query.trim()} …`] : [])].join(', ')}</span></button>
            <section class={['artists-grid pt-md transition-opacity duration-400', filterOpen && 'opacity-85']}>
                <ul class="lg:gap-x-1.5 gap-x-main w-full grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 items-center">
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

</article>
<style lang="postcss">
   	@reference '#lib/styles/app.css';
    .ft-title {
        @apply lg:fixed top-(--hh-plus) right-main lg:w-(--sidebar-w-inner) w-full shrink-0 lg:border-b-6 border-b-4 py-main z-300 font-tz-mono lg:text-intro text-lg lowercase text-center text-pretty hyphens-none ;
    }
    .artists-grid {
        @apply lg:w-(--page-w-inner) lg:mt-md first-of-type:mt-md lg:px-main mb-xl;
    }
    .filter-wrapper{
        @apply fixed bg-linear-to-r from-(--thm) via-white to-(--thm) bottom-0 left-0 right-0 z-1000;
    }
    .filter-wrapper.open{
        @apply from-(--thm)/85 via-white/85 to-(--thm)/85 backdrop-blur-xs;
    }
</style>

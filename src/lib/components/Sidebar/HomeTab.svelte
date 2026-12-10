
<script lang="ts">
    // 1. internal
    import { page } from '$app/state';
    import { resolve } from '$app/paths';
    import { fade } from 'svelte/transition';
   	import { formatDate, DATE_FORMATS } from '#lib/utils/formatDate.js';
   	import { formatPeriod } from '#lib/utils/formatPeriod.js';

    // 3. components
	import Subscribe from '#lib/components/Subscribe.svelte';
	import { m } from '#lib/paraglide/messages.js';


    // 3. state
    const nwsl: number = $derived(page.data.pageData?.news.length)
    let nth = $state(0)
    function next() {
        if (!nwsl) return;
        nth = (nth + 1) % nwsl;
    }
    function prev() {
        if (!nwsl) return;
        nth = (nth - 1 + nwsl) % nwsl;
    }

    // 4. residents (current/past split is done in /(sidebar)/+page.server.ts)
    const visibleResidents = $derived(page.data.residents ?? []);
    const showingPast = $derived(page.data.residentsMode === 'past');
</script>

<!-- SNIPPETS -->
{#snippet residents()}
    <header class="sidebar-header justify-end">
        <h3>{showingPast ? m.recent() : ''} {m.tab_artists()}</h3>
    </header>
    <div class="sidebar-content">
        <ul>
            {#each visibleResidents as resident, i (resident.id)}
                <li class="not-last:border-b border-black/5 flex gap-4 justify-between py-0.5"
                    style:opacity={showingPast ? 1 - i * 0.15 : null}
                >
                    <a href={resolve(resident.id)} class="font-marfa font-bold">
                        {resident.title}
                    </a>
                    <span class="font-marfa font-bold text-black/35">
                        {#if !resident.period.yearonly}
                            {formatPeriod(resident.period)}
                        {:else}
                            {formatDate(resident.period.start, DATE_FORMATS.year)}
                        {/if}
                    </span>
                </li>
            {/each}
            {#if showingPast}
            <li>…</li>
            {/if}
        </ul>
    </div>
{/snippet}
{#snippet updates()}
    <div class="grid">
        {const newsitems = page.data.pageData?.news}
        {#key nth}
            <!-- prevent brief stacking of elements by positioning in the same grid-cel -->
            <svelte:element
              this={
                newsitems[nth].isListed
                  ? 'a'
                  : (newsitems[nth].link ? 'a' : 'div')
              }
              href={newsitems[nth].link
                ? newsitems[nth].link
                : newsitems[nth].isListed ? newsitems[nth].id : undefined
              }
              target={newsitems[nth].link ? '_blank' : undefined}
              class="col-start-1 row-start-1"
            >
                <ul
                    class="col-start-1 row-start-1"
                    in:fade={{ duration: 100, delay: 100 }}
                    out:fade={{ duration: 100 }}
                >
                    <li class="font-marfa font-bold text-purple-500">{newsitems[nth].category}</li>
                    {#if newsitems[nth].highlightSum}
                        <li class="font-marfa font-bold ">{newsitems[nth]?.highlightSum}</li>
                    {/if}
                    {#if newsitems[nth].highlightSub}
                        <li class="font-tz font-bold text-black/35">{newsitems[nth].highlightSub}</li>
                    {/if}
                </ul>
            </svelte:element>
        {/key}
    </div>
{/snippet}
{#snippet updatesNav()}
    <div class="updates-nav">
        <button onclick={prev} class="cursor-pointer font-tz">&larr;</button>
        <button onclick={next} class="cursor-pointer font-tz">&rarr;</button>
    </div>
{/snippet}
<!-- Markup -->
<!-- headline -->
<div class="font-tz text-intro">
    {page.data.pageData?.headline}
</div>
<!-- sections -->
<div class="flex flex-col justify-end gap-y-lg">
    {#if page.data.pageData?.news.length }
    <figure class="sidebar-section">
        <header class="sidebar-header flex justify-between">
            {@render updatesNav()}
            <h3><a href="/updates">updates</a></h3>
        </header>
        <div class="sidebar-content">
            {@render updates()}
        </div>
    </figure>
    {/if}
    {#if visibleResidents.length}
    <figure class="sidebar-section">
        {@render residents()}
    </figure>
    {/if}
    <figure class="sidebar-section">
        <header class="sidebar-header justify-end mb-main">
            <h3>{m.subscribe_footer_text()}</h3>
        </header>
        <Subscribe />
    </figure>
</div>

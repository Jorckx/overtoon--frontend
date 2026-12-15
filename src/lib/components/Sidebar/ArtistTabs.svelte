
<script lang="ts">
    // 1. internal
    import { page } from '$app/state';
    import { resolve } from '$app/paths';
   	import { formatDate, DATE_FORMATS } from '#lib/utils/formatDate.js';
	import { formatPeriod } from '#lib/utils/formatPeriod.js';
	import { localizeHref } from '#lib/paraglide/runtime.js';
    import { afterNavigate } from '$app/navigation';
	import  Image  from '#lib/components/Image.svelte';
	// import { formatDate } from '#lib/utils/formatDate.ts';
	// import Swiper from '../Swiper.svelte';

    // 2. state
    let activeTab = $state<string>('text');

    // mobile gallery: one image at a time, tap for the next
    let galleryIndex = $state(0);
    const gallery = $derived(page.data.pageData?.gallery ?? []);
    const current = $derived(gallery[galleryIndex] ?? gallery[0]);
    // new artist -> back to the first image
    $effect(() => {
        void page.data.pageData?.id;
        galleryIndex = 0;
    });

    // 3. nav back
    // default for direct visits / reloads / arriving from elsewhere
    let backHref = $state(resolve(localizeHref('/artists')));

    afterNavigate(({ from }) => {
        if (from?.route.id === '/artists') {
            backHref = from.url.pathname + from.url.search;
        }
    });
</script>

<!-- SNIPPETS -->
{#snippet activities()}
    <header class="sidebar-header justify-end">
        <h3>projects / events</h3>
    </header>
    <div class="sidebar-content">
        <ul>
            {#each page.data.pageData.activities as activity (activity.id)}
                <li class="not-last:border-b border-black/10 grid grid-cols-[auto_1fr] gap-4 justify-between py-0.5">
                    <a href={resolve(activity.id)}>
                        {activity.title}
                    </a>
                    <span class="opacity-35 font-marfa font-bold text-end">
                        {formatPeriod(activity)}
                    </span>
                </li>
            {/each}
        </ul>
    </div>
{/snippet}
{#snippet presentations()}
    <header class="sidebar-header justify-end">
        <h3>presentations</h3>
    </header>
    <div class="sidebar-content">
        <ul>
            {#each page.data.pageData.presentations as presentation (presentation.id)}
                <li class="not-last:border-b border-black/10 flex gap-4 justify-between py-0.5">
                    <a href={resolve(presentation.link)}>
                        {@html presentation.text}
                    </a>
                </li>
            {/each}
        </ul>
    </div>
{/snippet}
{#snippet links()}
    <header class="sidebar-header justify-end">
        <h3>links</h3>
    </header>
    <div class="sidebar-content">
        <ul>
            {#each page.data.pageData.links as link (link.id)}
                <li class="not-last:border-b border-black/10 flex gap-4 justify-between py-0.5">
                    <a href={link.id} target="_blank" rel="noopener noreferrer">
                        {link.label}
                    </a>
                </li>
            {/each}
        </ul>
    </div>
{/snippet}
{#snippet periods()}
    <header class="sidebar-header justify-end">
        <h3>residency at Overtoon</h3>
    </header>
    <div class="sidebar-content mb-0">
        <ul>
            {#each page.data.pageData.periods as period, i (i)}
                <li class="not-last:border-b border-black/5 font-marfa font-bold py-0.5">
                    <svelte:element
                        class="flex gap-sm items-center justify-between"
                        this={page.data.pageData.periods.event?.length ? 'a' : 'div'}
                        href={page.data.pageData.periods.event?.[0] ? page.data.pageData.periods.event[0].id : undefined}
                    >
                        {#if period.yearonly}
                        {formatDate(period.start, DATE_FORMATS.year)}
                        {:else}
                        {formatPeriod(period)}
                        {/if}
                        {#if period.residencetype}<span class="label">{period.residencetype}</span>{/if}
                    </svelte:element>
                </li>
            {/each}
        </ul>
    </div>
{/snippet}
{#snippet tabs()}
    {@const pg = page.data.pageData }
    <!-- prim tab -->
    <button type="button" role="tab"
        aria-selected={activeTab === 'text'}
        class="tab-button {activeTab === 'text' ? '' : 'opacity-35'}"
        onclick={() => (activeTab = 'text')}
    >
        text
    </button>
    <div class="flex gap-x-sm">
        <!-- gallery tab -->
        <button type="button" role="tab"
            aria-selected={activeTab === 'gallery'}
            class="tab-button lg:hidden {activeTab === 'gallery' ? '' : 'opacity-35'}"
            onclick={() => (activeTab = 'gallery')}
        >
            gallery
        </button>
        <!-- sec tab -->
        {#if pg.activities?.length || pg.periods?.length || pg.links?.length || pg.presentations?.length }
        <button type="button" role="tab"
            aria-selected={activeTab === 'activities'}
            class="tab-button {activeTab === 'activities' ? '' : 'opacity-35'}"
            onclick={() => (activeTab = 'activities')}
        >
            info & links
        </button>
        {/if}
    </div>
{/snippet}


<!-- Markup -->
<div class="grid grid-rows-[auto_minmax(0,1fr)_auto] flex-col h-full gap-y-0">
    <!-- headline -->
    <header class="border-b-4 lg:border-b-6 pb-sm">
        <a href={backHref} class="tab-back">←&nbsp;artists</a>
        <h1 class="tab-title">{page.data.pageData?.title}</h1>
    </header>

    <!-- views -->
    <div class="flex flex-col justify-start">
        <!-- info -->
        {#if activeTab === 'text'}
        <div class="tab-text pt-main">{@html page.data.pageData?.text}</div>
        <!-- activities -->
        {:else if activeTab === 'activities'}
        <div class="my-main pt-md flex flex-col gap-y-md h-full overflow-y-scroll">
            <figure>
                {@render periods()}
            </figure>
            {#if page.data.pageData?.activities.length}
            <figure>
                {@render activities()}
            </figure>
            {/if}
            {#if page.data.pageData?.presentations?.length}
            <figure>
                {@render presentations()}
            </figure>
            {/if}
            {#if page.data.pageData?.links.length}
            <figure>
                {@render links()}
            </figure>
            {/if}
        </div>
        {:else if activeTab === 'gallery'}
        {#if current}
        <div class="lg:hidden pt-sm">
            {#if gallery.length > 1}
                <div class="pb-sm text-right text-base leading-none font-bold font-marfa text-black">{galleryIndex + 1}/{gallery.length}</div>
            {/if}
            {#key current.id}
                {#if gallery.length > 1}
                    <button type="button" class="block w-full cursor-pointer" aria-label="Next image"
                        onclick={() => (galleryIndex = (galleryIndex + 1) % gallery.length)}>
                        <figure class="max-h-[60dvh] flex justify-center">
                            <Image image={current} fit="contain" maxh="60dvh" />
                        </figure>
                    </button>
                {:else}
                    <figure class="max-h-[60dvh] flex justify-center">
                        <Image image={current} fit="contain" maxh="60dvh" />
                    </figure>
                {/if}
            {/key}
        </div>
        {/if}
        {/if}
    </div>

    <!-- tabs -->
    <div class="tabs" role="tablist">
        {@render tabs()}
    </div>
</div>

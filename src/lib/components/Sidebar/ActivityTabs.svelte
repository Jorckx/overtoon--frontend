
<script lang="ts">
    // 1. internal
    import { page } from '$app/state';
    import { resolve } from '$app/paths';
    import { localizeHref } from '#lib/paraglide/runtime.js';
    import Image from '#lib/components/Image.svelte';
   	// import { formatPeriod } from '#lib/utils/formatPeriod.js';

    // 3. state
    let activeTab = $state<string>('text');

    // mobile gallery: one image at a time, tap for the next
    let galleryIndex = $state(0);
    const gallery = $derived(page.data.pageData?.gallery ?? []);
    const current = $derived(gallery[galleryIndex] ?? gallery[0]);
    // new activity -> back to the first image
    $effect(() => {
        void page.data.pageData?.id;
        galleryIndex = 0;
    });
</script>

<!-- SNIPPETS -->
{#snippet artists()}
    <header class="sidebar-header justify-end">
        <h3>Artists</h3>
    </header>
    <div class="sidebar-content">
        <ul>
            {#each page.data.pageData.artists as artist (artist.id)}
                <li class="not-last:border-b border-black/10 flex gap-4 justify-between py-0.5">
                    <a href={resolve(artist.id)}>
                        {artist.title}
                    </a>
                </li>
            {/each}
        </ul>
    </div>
{/snippet}
{#snippet tabs()}
    <!-- prim tab -->
    <button type="button" role="tab"
        aria-selected={activeTab === 'text'}
        class="tab-button {activeTab === 'text' ? '' : 'opacity-35'}"
        onclick={() => (activeTab = 'text')}
    >
        text
    </button>
    <!-- gallery tab (mobile only, the desktop gallery is next to the sidebar) -->
    {#if gallery.length}
    <button type="button" role="tab"
        aria-selected={activeTab === 'gallery'}
        class="tab-button lg:hidden {activeTab === 'gallery' ? '' : 'opacity-35'}"
        onclick={() => (activeTab = 'gallery')}
    >
        gallery
    </button>
    {/if}
    <!-- sec tab -->
    {#if page.data.pageData?.artists.length}
    <button type="button" role="tab"
        aria-selected={activeTab === 'details'}
        class="tab-button {activeTab === 'details' ? '' : 'opacity-35'}"
        onclick={() => (activeTab = 'details')}
    >
       info & links
    </button>
    {/if}
{/snippet}
{#snippet links()}
    <header class="sidebar-header justify-end">
        <h3>links</h3>
    </header>
    <div class="sidebar-content">
        <ul>
            {#each page.data.pageData.links as link (link.id)}
                <li class="not-last:border-b border-black/10 flex gap-4 justify-between py-0.5">
                    <a href={link.id}>
                        {link.label}
                    </a>
                </li>
            {/each}
        </ul>
    </div>
{/snippet}
{#snippet specs()}
    <header class="sidebar-header justify-end">
            <h3>Specifications</h3>
    </header>
    <div class="sidebar-content">
        <ul>
            {#each page.data.pageData.specs as spec, i (i)}
                <li class="not-last:border-b border-black/10 justify-start py-0.5">
                    {spec.description} {spec.label}
                    <span>
                    {#each spec.names as name, i (i)}
                        {name.name}
                    {/each}
                    </span>
                </li>
            {/each}
        </ul>
    </div>
{/snippet}
{#snippet featuring()}
    <header class="sidebar-header justify-end">
            <h3>Credits</h3>
    </header>
    <div class="sidebar-content">
        <ul>
            {#each page.data.pageData.featuring as spec, i (i)}
                <li class="not-last:border-b border-black/10 justify-start py-0.5">
                    {spec.description} {spec.label}
                    <span>
                    {#each spec.names as name, i (i)}
                        {name.name}
                    {/each}
                    </span>
                </li>
            {/each}
        </ul>
    </div>
{/snippet}

<!-- Markup -->
<div class="grid grid-rows-[auto_minmax(0,1fr)_auto] flex-col h-full gap-y-main">
    <!-- headline -->
    <header class="border-b-4 lg:border-b-6 pb-sm">
        <a href={resolve(localizeHref('/activities'))} class="tab-back">←&nbsp;activities</a>
        <h1 class="tab-title">{page.data.pageData?.title}</h1>
        <h2 class="tab-subtitle">{page.data.pageData?.subtitle}</h2>
    </header>

    <!-- views -->
    <div class="flex flex-col justify-start">
        <!-- info -->
        {#if activeTab === 'text'}
        <div class="tab-text">
            {@html page.data.pageData?.text}
        </div>
        <!-- activities -->
        {:else if activeTab === 'details'}
        <div class="my-main flex flex-col gap-y-main h-full overflow-y-scroll">
            {#if page.data.pageData?.artists.length}
            <figure>
                {@render artists()}
            </figure>
            {/if}
            {#if page.data.pageData?.links.length}
            <figure>
                {@render links()}
            </figure>
            {/if}
            {#if page.data.pageData?.specs.length}
            <figure>
                {@render specs()}
            </figure>
            {/if}
            {#if page.data.pageData?.featuring.length}
            <figure>
                {@render featuring()}
            </figure>
            {/if}
        </div>
        {:else if activeTab === 'gallery' && current}
        <div class="lg:hidden pt-main">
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
    </div>

    <!-- tabs -->
    <div class="tabs" role="tablist">
        {@render tabs()}
    </div>
</div>

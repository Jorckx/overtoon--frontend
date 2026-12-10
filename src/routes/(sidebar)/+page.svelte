<script lang="ts">
// 1. internal
import { page } from '$app/state';
import type { pageChildrenType } from './query.ts';
import { localizeHref } from '#lib/paraglide/runtime.js';
import { resolve } from '$app/paths';

// 1. components
import Image from "#lib/components/Image.svelte"
import HomeTab from "#lib/components/Sidebar/HomeTab.svelte"
import Sidebar from "#lib/components/Sidebar/index.svelte"

</script>

<!-- SNIPPETS -->
{#snippet sidebarContent()}
    <HomeTab/>
{/snippet}
{#snippet highlight(hl: pageChildrenType, text: string)}
    <figure class="h-full max-w-dvw flex w-full relative">
        {#if hl.random}
            <Image image={hl.random} ratio="inherit" />
        {:else}
        <Image image={hl.cover} ratio="inherit" maxh="100%" fit="cover" />
        {/if}
        <!-- mobile only: on desktop the title is shown next to the swiper nav via `info` -->
        <figcaption class="max-lg:w-full text-intro lg:text-base px-4 py-3 absolute left-0 bottom-0 leading-none z-200 bg-linear-to-r from-white to-(--thm)/90 font-tz">
            {#if text}
                <p>
                    <!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted content from Kirby -->
                    {@html text}
                </p>
            {:else}
            {#if hl.parent}
                <a href={resolve(localizeHref(`/${hl.parentId}`))} class="text-black/35">{hl.parent}&nbsp;&rarr;&nbsp;</a>{/if}<a href={resolve(localizeHref(`/${hl.id}`))}>{hl.title}</a>
            {/if}
        </figcaption>
    </figure>
{/snippet}


<!-- MARKUP -->
<div class="h-[calc(100dvh-var(--hh))] grid grid-rows-[auto_minmax(0,1fr)] lg:grid-rows-1 overflow-clip relative bg-transparent">
    <!-- mobile topper -->
    <h1 class="lg:hidden grow border-b-2 pt-md p-main text-md leading-tight font-tz bg-linear-to-b from-white to-(--thm)/50">
        {page.data.pageData?.headline}
    </h1>
    <!-- highlight -->
    {#if page.data.pageData.highlights.length}
    <div class="flex flex-wrap justify-end h-full shrink overflow-clip ">
        {@render highlight(page.data.pageData.highlights[0].page[0], page.data.pageData.highlights[0].text)}
    </div>
    {/if}
</div>

<div class="hidden lg:block">
    <Sidebar content={sidebarContent} />
</div>


<style>
    figcaption > p :global(a){
        text-decoration: underline;
        opacity: 0.35;
    }
</style>

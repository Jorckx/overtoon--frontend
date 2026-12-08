<script lang="ts">
// 1. internal
import { page } from '$app/state';
import { fade } from 'svelte/transition';

// import reveal from "#lib/utils/reveal.js"

// 1. components
import Image from "#lib/components/Image.svelte"
import HomeTab from "#lib/components/Sidebar/HomeTab.svelte"
import Sidebar from "#lib/components/Sidebar/index.svelte"
import Swiper from '#lib/components/Swiper.svelte';
import { homeSwiper } from '#lib/utils/SwiperParams.ts';

// 3. state
// const hll = $derived(page.data.pageData?.highlights.length)
// let nth = $state(0)
// function next() {
//     if (!hll) return;
//     nth = (nth + 1) % hll;
// }
// function prev() {
//     if (!hll) return;
//     nth = (nth - 1 + hll) % hll;
// }

</script>

<!-- SNIPPETS -->
{#snippet sidebarContent()}
    <HomeTab/>
{/snippet}
{#snippet slide(hl, text)}
    <figure class="group h-full max-w-dvw flex justify-end">
        {#if hl.page[0].random}
            <Image image={hl.page[0].random} ratio="inherit" />
        {:else}
        <Image image={hl.page[0].cover} ratio="inherit" />
        {/if}
        <!-- mobile only: on desktop the title is shown next to the swiper nav via `info` -->
        <figcaption class="opacity-0 group-hover:opacity-100 duration-300 px-main py-sm fixed bottom-0 left-0 bg-linear-to-r from-white/95 to-(--thm) backdrop-blur-sm font-tz">
            {#if text}
                <p>
                    {@html text}
                </p>
            {:else}
                {#if hl.page[0].parent}<a href="/{hl.page[0].Id}" class="text-black/35">{hl.page[0].parent}&nbsp;&rarr;&nbsp;</a>{/if}<a href="/{hl.page[0].id}">{hl.page[0].title}</a>
            {/if}
        </figcaption>
    </figure>
{/snippet}
{#snippet highlight(hl, text)}
    <figure class="h-full max-w-dvw flex w-full">
        {#if hl.random}
            <Image image={hl.random} ratio="inherit" />
        {:else}
        <Image image={hl.cover} ratio="inherit" maxh="100%" fit="contain" />
        {/if}
        <!-- mobile only: on desktop the title is shown next to the swiper nav via `info` -->
        <figcaption class="px-4 py-3 absolute left-0 bottom-0 leading-none z-200 bg-linear-to-r from-white to-(--thm)/90 font-tz">
            {#if text}
                <p>
                    {@html text}
                </p>
            {:else}
                {#if hl.parent}<a href="/{hl.parentId}" class="text-black/35">{hl.parent}&nbsp;&rarr;&nbsp;</a>{/if}<a href="/{hl.id}">{hl.title}</a>
            {/if}
        </figcaption>
    </figure>
{/snippet}
{#snippet info(hl)}
    <a href="/{hl.page[0].id}">
        {#if hl.page[0].parent}<span class="text-black/35">{hl.page[0].parent}&nbsp;&rarr;&nbsp;</span>{/if}{hl.page[0].title}
    </a>
{/snippet}

<!-- MARKUP -->
<div class="h-[calc(100dvh-var(--hh))] overflow-scroll relative bg-black">
    <!-- {#if hll > 1}
    <div class="absolute left-0 top-0 z-200 text-white bg-blend-difference flex gap-main p-sm text-base">
        <button class=" font-black cursor-pointer" onclick={prev}>&larr;</button>
        <button class=" font-black cursor-pointer" onclick={next}>&rarr;</button>
    </div>
    {/if}
    {#key nth}
    <figure class="h-full max-w-dvw">
        <Image image={page.data.pageData.highlights[nth].cover} ratio="inherit" />
        <figcaption class="px-sm py-0.5 fixed bottom-sm left-sm bg-white/95 backdrop-blur-sm font-tz">
            <a href="/{page.data.pageData.highlights[nth].id}">
            {page.data.pageData.highlights[nth].title}
            </a>
        </figcaption>
    </figure>
    {/key} -->
    {#if page.data.pageData.highlights.length}
        <div transition:fade={{ duration: 2000, delay: 300 }} class="h-full">

    <Swiper  data={page.data.pageData.highlights} {slide} {info} params={homeSwiper} height="100%"/>
        </div>
    {/if}
    <!-- {#if page.data.pageData.highlights.length}
    <div class="flex flex-wrap justify-end h-full overflow-clip">
        {@render highlight(page.data.pageData.highlights[0].page[0], page.data.pageData.highlights[0].text)}
    </div>
    {/if} -->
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

<script lang="ts">
// 1. internal
import { page } from '$app/state';
import reveal from "#lib/utils/reveal.js"

// 1. components
import Image from "#lib/components/Image.svelte"
import HomeTab from "#lib/components/Sidebar/HomeTab.svelte"
import Sidebar from "#lib/components/Sidebar/index.svelte"
import Swiper from '#lib/components/Swiper.svelte';

// 3. state
const hll = $derived(page.data.pageData?.highlights.length)
let nth = $state(0)
function next() {
    if (!hll) return;
    nth = (nth + 1) % hll;
}
function prev() {
    if (!hll) return;
    nth = (nth - 1 + hll) % hll;
}

</script>

<!-- SNIPPETS -->
{#snippet sidebarContent()}
    <HomeTab/>
{/snippet}
{#snippet slide(hl)}
    <figure class="h-full max-w-dvw">
        {#if hl.random}
            <Image image={hl.random} ratio="inherit" />
        {:else}
        <Image image={hl.cover} ratio="inherit" />
        {/if}
        <!-- mobile only: on desktop the title is shown next to the swiper nav via `info` -->
        <figcaption class="md:hidden px-sm py-0.5 fixed bottom-sm left-sm bg-white/95 backdrop-blur-sm font-tz">
            <a href="/{hl.id}">{hl.title}</a>
        </figcaption>
    </figure>
{/snippet}
{#snippet info(hl)}
    <a href="/{hl.id}">
        {#if hl.parent}<span class="text-black/35">{hl.parent}&nbsp;&rarr;&nbsp;</span>{/if}{hl.title}
    </a>
{/snippet}

<!-- MARKUP -->
<div class="h-[calc(100dvh-var(--hh))] overflow-clip relative">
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
    <Swiper data={page.data.pageData.highlights} {slide} {info} height="100%" variant="images" nav/>
</div>
<div class="hidden lg:block">
<Sidebar content={sidebarContent} />
</div>

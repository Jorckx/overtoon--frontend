<script lang="ts" generics="T">
    // 1. internal
    import type { Snippet } from 'svelte';
    import type { SwiperOptions } from 'swiper/types';
    import { onMount } from 'svelte';
    import { defaultParams } from '#lib/utils/SwiperParams.js';
    // register once in the root layout:
    // import { register } from 'swiper/element/bundle';
	// register();
	// import Arrow from '#lib/components/icon/Arrow.svelte'

	interface Props {
	  data: T[] | undefined,
      slide: Snippet<[T]>,
      info?: Snippet<[T]>,
      infoString?: string,
      params?: null | SwiperOptions,
      nav?: boolean,
      hascount?: boolean,
      ratio?: string,
      height?: string,
      variant?: 'cards' | 'images',
	}

    let {
      data,
      params = defaultParams,
      slide,
      nav = false,
      hascount,
      ratio,
      height,
      info,
      infoString,
      variant = 'cards',
    }: Props = $props();

	// JAVASCRIPT
	const BREAKPOINT = 768;
	const minLoopSlides = 6;
	// null = not decided yet (SSR + first client render). Nothing heavy is rendered until we know.
    let isMobile = $state<boolean | null>(null);
    let swiperEl = $state<SwiperContainer | null>(null);

    const count = $derived(data?.length ?? 0);
    // real index of the active slide (loop-safe), used to resolve the `info` snippet
    let active = $state(0);
    const slides = $derived.by(() => {
        if (count === 0) return [];
        const repeats = count < minLoopSlides ? Math.ceil(minLoopSlides / count) : 1;
        return Array.from({ length: count * repeats }, (_, i) => data[i % count]);
    });

    onMount(() => {
        const mq = window.matchMedia(`(max-width: ${BREAKPOINT - 1}px)`);
        isMobile = mq.matches;
        const handler = (e: MediaQueryListEvent) => (isMobile = e.matches);
        mq.addEventListener('change', handler);
        return () => mq.removeEventListener('change', handler);
    });

    // (re)initialise whenever a fresh <swiper-container> appears on desktop
    $effect(() => {
        if (isMobile !== false || !swiperEl || count < 2) return;
        if (swiperEl.swiper) return; // already initialised
        Object.assign(swiperEl, params ?? defaultParams);
        swiperEl.initialize();
    });

</script>

{#if data}
{#if count === 1}
    <div class="single-image flex items-end justify-center" style:height={height ?? '60dvh'}>
        {@render slide(data[0])}
    </div>
{:else if isMobile && variant === 'images'}
    <div class="image-row flex w-dvw gap-4 overflow-x-auto" style:height={height ?? '60dvh'}>
    	{#each data as item, i (i)}
    		<div class="h-full shrink-0">
    			{@render slide(item)}
    		</div>
    	{/each}
    </div>
    {:else if isMobile}
    <div class="gallery w-full">
    	{#each data as item, i (i)}
    		{@render slide(item)}
    	{/each}
    </div>
{:else}
<div
    class="swiper-wrapper relative content-end w-full min-w-0 max-w-full"
    style:height={height ? height : '80vh'}

>
    {#if (nav || variant === 'images') && count > 1}
    	<div class="swiper-nav" class:swiper-nav-cards={variant === "cards"}>
    		<div class="swiper-prev font-normal font-tz">&larr;</div>
            {#if hascount}
            <div class="swiper-count text-base leading-none font-bold font-tz-mono">{active}/{count}</div>
            {/if}
    		<div class="swiper-next font-normal font-tz">&rarr;</div>
            {#if info}
                <div class="swiper-info">{@render info(data[active])}</div>
            {:else if infoString}
                <div class="swiper-info">{infoString}</div>
            {/if}
    	</div>
	{/if}
	<swiper-container bind:this={swiperEl} class="swiper h-full w-full max-w-full" init="false"
		onswiperslidechange={(e: CustomEvent) => (active = (e.detail[0].realIndex ?? 0) % count)}>
  		{#each slides as item, i (i)}
      		<swiper-slide
                class="content-end {variant === 'images' ? 'image-slide' : 'card-slide'}"
	            style:--ratio={ratio ? ratio : 'inherit'}
            >
     			{@render slide(item)}
      		</swiper-slide>
  		{/each}
	</swiper-container>
</div>
{/if}
{/if}

<style>
@reference '#lib/styles/app.css';
swiper-container::part(wrapper) {
    transition-timing-function: linear !important;
	overflow: visible;
}

swiper-slide {
	width: auto;
	height: 100%;
	display: flex;
	overflow: visible;
	align-items: flex-end;
	@apply duration-200!;
}
/* Cards: the slide takes the swiper height, the card fills it (h-full) and its
   width follows the content (image ratio), which slidesPerView 'auto' measures. */
swiper-slide.card-slide {
	align-items: stretch;
	/* equal-width slides: every card image scales the same. Override with --card-w */
	width: var(--card-w, clamp(14rem, 30vw, 30rem));
	flex-shrink: 0;
}
swiper-slide.card-slide > :global(*) {
	height: 100%;
	width: 100%;
}
/* Image slideshow: slide takes the swiper height, width follows the image ratio.
   !important beats the inline height/width styles set by Image.svelte. */
swiper-slide.image-slide {
	height: 100%;
	width: auto;
	align-items: stretch;
	justify-content: center;
	overflow: hidden;
	background-repeat: repeat;
	width: 100%;
}
swiper-slide.image-slide :global(figure) {
	display: block;
	height: 100%;
	margin: 0;
}
.image-row :global(img),
.image-row :global(video),
.single-image :global(img),
.single-image :global(video),
swiper-slide.image-slide :global(img),
swiper-slide.image-slide :global(video) {
	height: 100% !important;
	width: auto !important;
	max-width: none;
	object-fit: cover;
	display: block;
}
.swiper-next, .swiper-prev{
    @apply  cursor-pointer selection:bg-transparent;
}
.swiper-nav{
    @apply px-4 py-3 absolute left-0 bottom-0 leading-none z-200 bg-linear-to-r from-white to-(--thm)/90 flex items-center justify-end gap-3 font-tz;
}
.swiper-nav.swiper-nav-cards {
    @apply from-transparent flex items-center leading-none px-0 pb-sm mt-1.5  mb-0 min-h-(--tth) w-(--page-w-inner) to-transparent relative border-b-0 top-0 justify-start bottom-auto text-intro;
}
.swiper-nav.swiper-nav-cards .swiper-info {
    @apply text-intro font-tz-mono font-normal;
}
.swiper-info{
    @apply text-sm pl-sm font-marfa font-bold text-black;
}
/*:global(.swiper-slide-active){
    @apply w-1/3!;
}*/
</style>

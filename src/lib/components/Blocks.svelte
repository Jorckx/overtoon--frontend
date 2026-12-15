<script lang="ts">
    import { page } from '$app/state';
    import type { imageType } from '#lib/queries/index.js';
	import Figure from '#lib/components/Figure.svelte';
	import Swiper from '#lib/components/Swiper.svelte';
	// import reveal from '#lib/utils/reveal.js';
</script>
<!-- SNIPPETS -->
{#snippet image(image: imageType)}
    <Figure image={image} expandable />
{/snippet}

{#if page.data.pageData.blocks.length}
    {const blocks = page.data.pageData.blocks}
    <div class="blocks">
        {#each blocks as block, i (i)}
            <div class="block block-type-{block.type}" >
                {#if block.type === 'heading'}
                    <svelte:element this={block.content.level || 'h3'} class="flex flex-wrap justify-start">
                        <!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted content from Kirby -->
                        {@html block.content.text}
                    </svelte:element>
                {/if}
                {#if block.type === 'text'}
                    <!-- Text is not inlined and must be wrapped in p elm!! -->
                    <!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted content from Kirby -->
                    {@html block.content.text}
                {/if}
                {#if block.type === 'quote'}
                <blockquote class="lg:max-w-150 my-main p-main mr-auto flex flex-col">
                    <p class="text-md font-black">{block.content.text}</p>
                    <!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted content from Kirby -->
                    <footer>{@html block.content.citation}</footer>
                </blockquote>
                {/if}
                {#if block.type === 'image'}
                    <Figure
                        image={block.content.image[0]}
                        expandable
                        fit="contain"
                        maxh="80dvh"
                    />
                {/if}
                {#if block.type === 'video'}
                    <div class="w-fit lg:px-big mx-auto">
                    <Figure
                        image={block.content.video[0]}
                        muted={false}
                        controls
                        maxh="80dvh"
                        fit="contain"
                        autoplay={false}
                    />
                    </div>
                {/if}
                {#if block.type === 'gallery'}
                    <Swiper data={block.content.images} slide={image} variant="images" />
                {/if}
            </div>
        {/each}
    </div>
{/if}

<style lang="postcss">
   	@reference '#lib/styles/app.css';
    .block {
        @apply block;
    }
    .block-type-heading, .block-type-text, .block-type-quote {
        @apply mx-auto lg:max-w-300 font-tz;
    }
    .block > :global(p){
        @apply not-last:mb-[1em] lg:text-base text-intro font-normal;
    }
    .block-type-heading {
        @apply  relative py-0  not-first:mt-[2em];
    }
    .block-level-h2 {
        @apply bg-(--bg,--color-grey-200) w-fit md:h-(--hh) text-left mb-main ;
    }
    .block-level-h3 {
        @apply mb-main mt-md;
    }

    .block-type-heading > *{
        @apply text-lg  not-last:mb-[1em];
    }
    .block-type-heading > h3{
        @apply lg:text-intro text-md max-w-3/5 leading-none pb-main not-first:lg:pt-md;
    }
    .block-type-heading > h4{
        @apply lg:text-base text-base font-bold font-marfa max-w-3/5 leading-none pb-main text-black/35;
    }
    .block-type-video, .block-type-gallery, .block-type-image {
        @apply my-md;
    }
    .block-type-quote > blockquote{

    }
</style>

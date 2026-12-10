<script lang="ts">
	import Figure from '../Figure.svelte';
    let {intro, options, bt = false} = $props()
</script>
<!-- SNIPPETS -->
{#snippet option(opt)}
    <figure class="lg:w-1/2 border-l-2 not-first:max-lg:pt-lg">
        <!-- res. name -->
        <header class="mb-main leading-tight border-b-2 pb-main pr-lg ">
            <!-- fallback to title if it's a page / else > name from the structure-field -->
            <h4 class="font-tz-mono text-left pl-main text-intro">{opt.name || opt.title}</h4>
        </header>
        <!-- body -->
        <div class="px-main">
            <!-- text -->
            <div class="flex flex-col gap-main">
                <p class="lg:pr-lg font-marfa max-md:text-sm max-lg:font-marfa">{@html opt.text}</p>
                {#if opt.images}
                    <Figure image={opt.images[0]}/>
                {/if}
            </div>
            <!-- specs -->
            {#if opt.specs}
            <ul class="lg:pr-lg mt-main flex flex-col text-sm">
                {#each opt.specs as spec, i (i)}
                <li class="text-xs py-0.5 border-t border-black/10">
                    <div class="inline mr-sm font-bold after:content-[':'] break-keep">{spec.label}</div><div class="inline">{spec.description}</div>
                </li>
                {/each}
            </ul>
            {/if}
        </div>
    </figure>

{/snippet}
<!-- MARKUP -->
{#if intro}
<div class="border-l-2 w-full pl-main pb-lg {bt ? 'bt' : ''}">
    <h3 class="lg:w-(--page-w) text-intro font-tz text-pretty">{@html intro}</h3>
</div>
{/if}
<div class="flex max-w-300 flex-wrap  grow-0 justify-start items-start" class:mt-main={!intro}>
    {#each options as opt, i (i)}
        {@render option(opt)}
    {/each}
</div>

<style lang="postcss">
   	@reference '#lib/styles/app.css';
    .bt{
        @apply border-t-2 pt-main;
    }
</style>

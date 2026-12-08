<script lang="ts">
    import { page } from '$app/state';

    // 3. DATA DEBUG
    import Datarow from '#lib/components/data/row.svelte'
    import Datawrapper from '#lib/components/data/wrapper.svelte'
	import reveal from '#lib/utils/reveal.ts';
</script>

<section class="mb-xl mt-lg js:reveal reveal-bottom" use:reveal={{duration: '400ms', delay: 200, opacityDuration: '300ms'}}>
    <!-- <h3 class="font-tz-mono shrink-0 text-intro lg:w-(--sidebar-w-inner) text-center pb-main border-b-6">Our residencies</h3> -->
    <h3 class="pb-lg lg:w-[calc(100%-var(--sidebar-w-inner))] text-intro font-tz text-pretty">{@html page.data.pageData?.intro2}</h3>
    <div class="flex max-w-300 flex-wrap max-lg:gap-y-lg grow-0 justify-start items-start">
        {#each page.data.pageData?.residencies as res (res.id)}
        <article class="lg:w-1/2 w-full min-h-40 border-l-2">
            <header class="mb-main leading-tight border-b-2 pb-main pr-lg">
                <h4 class="font-tz-mono text-left pl-main text-intro">{res.title} residency</h4>
            </header>
            <p class="pl-main text-base pr-lg">{@html res.text}</p>
        </article>
        {/each}
    </div>
</section>


<!-- DATA DEBUG -->
{#if page.data.devmode}
    {#snippet datarows()}
        <Datarow data={JSON.stringify(page.data.pageData, null, 2)} sum="page" />
        <Datarow data={JSON.stringify(page.data.layoutData, null, 2)} sum="layout" />
    {/snippet}
    <Datawrapper content={datarows}/>
{/if}

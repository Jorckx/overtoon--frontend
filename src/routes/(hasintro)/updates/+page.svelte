<script lang="ts">
    // 1. internal
    import { page } from '$app/state';
    import reveal from "#lib/utils/reveal.js"

    // 1. components
    import CardUpdate from '#lib/components/Card/Update.svelte'

</script>
<!-- SNIPPETS -->
{#snippet row(activity: activityType)}
    <CardUpdate item={activity} />
{/snippet}

<!-- MARKUP -->
<!-- ITEMS -->
<section class="mb-xl js:reveal reveal-bottom" use:reveal={{duration: '400ms', delay: 200, opacityDuration: '300ms'}}>
    <ul class="lg:w-full gap-x-main mx-auto flex flex-row flex-wrap justify-between">
        {#if page.data.pageData?.children.length}
    {#each page.data.pageData?.children as activity, i (i)}
        <li class="group w-full js:reveal" use:reveal={{delay: 100, duration: '0ms', opacityDuration: '600ms', once: false}}>
            {@render row(activity)}
        </li>
    {/each}
    {:else}
    <div class="mt-lg">

    <h3 class="text-intro font-tz">no updates…</h3>
    </div>
    {/if}
    </ul>
</section>

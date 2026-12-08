<script lang="ts">
    import { page } from '$app/state';

    // 3. DATA DEBUG
    import Datarow from '#lib/components/data/row.svelte'
    import Datawrapper from '#lib/components/data/wrapper.svelte'
	import reveal from '#lib/utils/reveal.ts';
	import Options from '#lib/components/sections/Options.svelte';

</script>

<section class="mb-xl mt-lg js:reveal reveal-bottom" use:reveal={{duration: '400ms', delay: 200, opacityDuration: '300ms'}}>
    <Options intro={page.data.pageData?.intro2} options={page.data.pageData?.residencies} />
</section>


<!-- DATA DEBUG -->
{#if page.data.devmode}
    {#snippet datarows()}
        <Datarow data={JSON.stringify(page.data.pageData, null, 2)} sum="page" />
        <Datarow data={JSON.stringify(page.data.layoutData, null, 2)} sum="layout" />
    {/snippet}
    <Datawrapper content={datarows}/>
{/if}

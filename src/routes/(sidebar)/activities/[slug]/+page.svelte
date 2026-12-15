<script lang="ts">
	// 2. internal
	import type { PageProps } from './$types';
    let { data }: PageProps = $props();

	// 2. components
	import type { imageType } from '#lib/queries/index.ts';
	import Image from '#lib/components/Image.svelte';
	import Swiper from '#lib/components/Swiper.svelte';
	import Sidebar from '#lib/components/Sidebar/index.svelte';
	import ActivityTabs from '#lib/components/Sidebar/ActivityTabs.svelte';
</script>
<!-- SNIPPETS -->
{#snippet sidebarContent()}
    <ActivityTabs/>
{/snippet}

{#snippet slide(img: imageType)}
    <Image image={img} controls/>
{/snippet}

<!-- MARKUP -->
{#if data.pageData}
    <!-- desktop only: on mobile the gallery lives in the sidebar tab -->
    <figure class="col-span-1 h-[calc(100dvh-var(--hh))] relative hidden lg:block">
    {#if data.pageData?.gallery?.length}
        <Swiper data={data.pageData.gallery} variant="images" {slide} height="100%"/>
    {:else}
        <Image image={data.pageData?.cover}/>
    {/if}
    </figure>
    <Sidebar content={sidebarContent} />
{:else}
    page not found…
{/if}

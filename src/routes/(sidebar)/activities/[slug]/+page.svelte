<script lang="ts">
	// 2. internal
	import type { PageProps } from './$types';
    let { data }: PageProps = $props();

	// 2. components
	import Image from '#lib/components/Image.svelte';
	import Sidebar from '#lib/components/Sidebar/index.svelte';
	import ActivityTabs from '#lib/components/Sidebar/ActivityTabs.svelte';
</script>
<!-- SNIPPETS -->
{#snippet sidebarContent()}
    <ActivityTabs/>
{/snippet}

<!-- MARKUP -->
{#if data.pageData}
    <figure class="col-span-1 h-[calc(100dvh-var(--hh))] relative">
        <Image image={data.pageData?.cover}/>
    </figure>
    <Sidebar content={sidebarContent} />
{:else}
    page not found…
{/if}

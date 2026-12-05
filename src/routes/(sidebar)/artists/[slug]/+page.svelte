<script lang="ts">
    import { page } from '$app/state';
	import Image from '#lib/components/Image.svelte';
	import Sidebar from '#lib/components/Sidebar/index.svelte';
	import ArtistTabs from '#lib/components/Sidebar/ArtistTabs.svelte';
	import Swiper from '#lib/components/Swiper.svelte';
</script>
<!-- SNIPPETS -->
{#snippet sidebarContent()}
    <ArtistTabs/>
{/snippet}
{#snippet slide(img)}
    <Image image={img} controls/>
{/snippet}

<figure class="col-span-1 h-[calc(100dvh-var(--hh))] relative hidden lg:block">
{#if page.data.pageData?.gallery.length}
    <Swiper data={page.data.pageData?.gallery} variant="images" {slide} height="100%"/>
<!-- <ul class="h-full overflow-scroll flex flex-col">
    {#each page.data.pageData?.gallery as img, i (i)}
        <div class="w-2/3">
        <Image image={img} maxh="100vh"/>
        </div>
    {/each}
</ul> -->
{:else}
    <Image image={page.data.pageData?.cover}/>
{/if}
</figure>
<Sidebar content={sidebarContent} />

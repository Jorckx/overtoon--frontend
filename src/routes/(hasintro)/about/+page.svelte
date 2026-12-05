<script lang="ts">
    import { page } from '$app/state';
    import Blocks from '#lib/components/Blocks.svelte'
	import Swiper from '#lib/components/Swiper.svelte';
	import { sliderParams } from '#lib/utils/SwiperParams.ts';
	import Image from '#lib/components/Image.svelte';
</script>
{#snippet slide(img)}
    <Image image={img} maxh="75vh"/>
{/snippet}

    <div class="h-[75vh] ">
        <Swiper data={page.data.pageData?.gallery} variant="images" {slide} params={sliderParams} />
    </div>
    <div class="flex border-t-6 py-main gap-main flex-row pr-(--sidebar-w)">
        <Blocks />
        <Blocks />
    </div>

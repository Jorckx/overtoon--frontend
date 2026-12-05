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
<article class="pt-[12px] p-main h-[200vh]">
    <header class="pt-50 pb-main font-tz  font-bold text-intro text-(--thm) border-b-6 ">
        <h2 class="lg:w-2/3 text-pretty hyphens-none max-w-250 mx-auto">{page.data.pageData.intro}</h2>
    </header>
    <div class="h-[75vh] ">
        <Swiper data={page.data.pageData?.gallery} variant="images" {slide} params={sliderParams} />
    </div>
    <div class="flex border-t-6 py-main gap-main flex-row">
        <Blocks />
        <Blocks />
    </div>
</article>

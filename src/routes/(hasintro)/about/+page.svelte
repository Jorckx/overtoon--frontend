<script lang="ts">
    import { page } from '$app/state';
    import Blocks from '#lib/components/Blocks.svelte'
	import Swiper from '#lib/components/Swiper.svelte';
	import { sliderParams } from '#lib/utils/SwiperParams.ts';
	import Image from '#lib/components/Image.svelte';
</script>
{#snippet slide(img)}
    <Image image={img} maxh="100%"/>
{/snippet}

<section class="">
    <Swiper data={page.data.pageData?.gallery} variant="images" {slide} params={sliderParams} />
</section>
<section class="border-t-2 py-lg ">
    <div class="max-w-250 lg:pr-(--sidewar-w-inner)">
        <Blocks />
    </div>
</section>
<section class="border-t-2 py-lg">
    studio's… (foto's?)
</section>
<section class="border-t-2 py-lg">
    contact…
</section>
<section class="border-t-2 py-lg">
    partners…
</section>

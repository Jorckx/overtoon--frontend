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
</section>
<section class=" py-lg lg:flex gap-md">
    <div class="lg:w-1/2">
        <Blocks />
    </div>
    <!-- <div class="lg-1/2">
        <Swiper data={page.data.pageData?.gallery} variant="images" {slide} params={sliderParams} />
    </div> -->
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

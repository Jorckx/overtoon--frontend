<script lang="ts">
   	import type { PageProps } from './$types';
    let { data }: PageProps = $props();
    import Blocks from '#lib/components/Blocks.svelte'
	// import Swiper from '#lib/components/Swiper.svelte';
	// import { aboutSwiper } from '#lib/utils/SwiperParams.ts';
	import Image from '#lib/components/Image.svelte';
	import reveal from '#lib/utils/reveal.js';
	import Figure from '#lib/components/Figure.svelte';
	import Options from '#lib/components/sections/Options.svelte';
</script>

{#snippet partners()}
    <div class="flex flex-col gap-lg border-l-2 border-t-2 pl-main pt-main lg:w-2/3 mr-auto">
        {#each data.pageData?.partners as partner, i (i)}
        <div class="flex flex-col gap-md">
            <h3 class="font-tz-mono text-intro">{partner.label}</h3>
            <ul class="font-tz flex gap-md">
                {#each partner.logo as pt, i (i)}
                <li class="h-12">
                    <a href={pt.link} target="_blank" rel="noopener noreferrer">
                    <Image image={pt.logo}/>
                    </a>
                </li>
                {/each}
            </ul>
        </div>
        {/each}
    </div>
{/snippet}
{#snippet contact()}
<div class="flex flex-col gap-md border-l-2 border-t-2 pl-main pt-main lg:w-2/3 ml-auto">
    <!-- team -->
    <div class="flex flex-col gap-main">
        <h3 class="font-tz-mono text-intro">team</h3>
        <ul class="font-tz">
            {#each data.pageData?.team as member, i (i)}
            <li><a href={member.email}>{member.name}</a>, <span class="text-black">{member.function}</span></li>
            {/each}
        </ul>
    </div>
    <!-- contact -->
    <div class="flex flex-col gap-main">
        <h3 class="font-tz-mono text-intro">contact</h3>
        <ul class="font-tz">
            <li class="text-balance">{data.pageData?.address}</li>
            {#if data.pageData?.email}<li>E-mail: <a href="mailto:{data.pageData?.email}">{data.pageData?.email}</a></li>{/if}
            {#if data.pageData?.vat}<li>VAT: {data.pageData?.vat}</li>{/if}
            {#if data.pageData?.phone}<li>phone: {data.pageData?.phone}</li>{/if}
        </ul>
    </div>
    <!-- online -->
    <div class="flex flex-col gap-main">
        <h3 class="font-tz-mono text-intro">online</h3>
        <ul class="font-tz">
            {#each data.pageData?.social as social, i (i)}
                <li><a href={social.url} target="_blank">{social.platform}</a></li>
            {/each}
        </ul>
    </div>
</div>
{/snippet}


<!-- MARKUP -->
<!-- blocks & gallery -->
<section class="my-md lg:mr-main flex flex-col lg:flex-row justify-end items-start gap-md js:reveal reveal-bottom" use:reveal={{duration: '300ms', delay: 80, opacityDuration: '300ms'}}>
    <div class=" lg:w-1/3 h-fit lg:border-l-2 lg:pl-main">
        <Blocks />
    </div>
    <Figure image={data.pageData?.gallery[0]} maxh="60vh" />
</section>

<!-- studio's -->
<section class="my-md js:reveal reveal-bottom" use:reveal={{duration: '300ms', delay: 80, opacityDuration: '300ms', once: false}}>
    <Options intro={data.pageData?.studiointro} options={data.pageData?.studios} bt />
</section>

<!-- contact -->
<section class="my-md  js:reveal reveal-bottom" use:reveal={{duration: '300ms', delay: 80, opacityDuration: '300ms', once: false}}>
    {@render contact()}
</section>

<!-- partners -->
<section class="mt-md mb-xl js:reveal reveal-bottom" use:reveal={{duration: '300ms', delay: 80, opacityDuration: '300ms', once: false}}>
    {@render partners()}
</section>

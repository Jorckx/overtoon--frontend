<script lang="ts">
    // import { page } from '$app/state';
    // import type { PageProps } from './$types';
    // let { data }: PageProps = $props();
  	import reveal from '#lib/utils/reveal.js';
    import Blocks from '#lib/components/Blocks.svelte'
</script>

<section class="my-md lg:mr-main flex flex-col lg:flex-row items-start gap-md js:reveal reveal-bottom justify-end" use:reveal={{duration: '300ms', delay: 80, opacityDuration: '300ms'}}>
    <div class="h-fit lg:border-l-2 lg:pl-main lg:w-(--page-w) pb-main border-b-2 lg:pr-[clamp(0px,var(--sidebar-w-inner),250px)]">
        <Blocks />
    </div>
</section>

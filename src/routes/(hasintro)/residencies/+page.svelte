<script lang="ts">
   	import type { PageProps } from './$types';
    let { data }: PageProps = $props();

	import reveal from '#lib/utils/reveal.ts';
	import Options from '#lib/components/sections/Options.svelte';
</script>

<section class="mb-xl mt-lg js:reveal reveal-bottom" use:reveal={{duration: '400ms', delay: 200, opacityDuration: '300ms'}}>
    <Options intro={data.pageData?.intro2} options={data.pageData?.residencies} />
</section>

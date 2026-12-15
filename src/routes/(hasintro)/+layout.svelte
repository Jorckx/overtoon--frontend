<script>
    import { resolve } from '$app/paths';
import { page } from '$app/state';
    let {children} = $props()
</script>
<article class="pt-3">
    <!-- intro -->
    <header class="pg-introwrapper" class:hasintro={page.data.pageData.intro}>
        <h1 class="pg-title">
            {page.data.pageData.title}
        </h1>
        {#if page.data.pageData.intro}
            <!-- eslint-disable-next-line svelte/no-at-html-tags -- trusted content from Kirby -->
            <h2 class="pg-intro">
                {@html page.data.pageData.intro}
            </h2>
        {/if}
    </header>
    <!-- page -->
    <div class="mx-main">
        {@render children()}
        {#if page.data.pageData?.parent}
        <a href={resolve(page.data.pageData?.parent)} class="back-btn">
            &larr;&nbsp;{page.data.pageData?.parent}
        </a>
        {/if}
    </div>
</article>
<style lang="postcss">
   	@reference '#lib/styles/app.css';
    .pg-introwrapper {
        @apply pt-sm mb-lg text-black px-main lg:gap-main gap-main flex flex-col lg:flex-row-reverse items-start;
    }
    .pg-introwrapper.hasintro {
        @apply mb-0 bg-linear-to-b to-(--thm) from-transparent;
    }
    .pg-title {
        @apply lg:fixed top-(--hh-plus) lg:w-(--sidebar-w-inner) w-full shrink-0 lg:border-b-6 border-b-4 pb-main font-tz-mono lg:text-intro text-lg lowercase text-center text-pretty hyphens-none max-lg:leading-tight;
    }
    .pg-intro {
        @apply lg:pt-lg lg:w-(--page-w-inner) w-full font-tz lg:border-b-6 border-b-4 text-intro text-pretty hyphens-none max-w-300 mr-auto pb-main lg:pr-lg;
    }
    .back-btn{
        @apply font-tz-mono text-intro text-center lg:w-(--sidebar-w-inner) ml-auto block border-b-2 py-main leading-none;
    }
</style>

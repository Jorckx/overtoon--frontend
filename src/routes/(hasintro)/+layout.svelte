<script>
    import { page } from '$app/state';
    let {children} = $props()
</script>
<article class="pt-3">
    <!-- intro -->
    <header class="pt-lg  text-black bg-linear-to-b to-(--thm) from-transparent px-main lg:gap-main gap-main flex flex-col lg:flex-row-reverse  items-start">
        <h1 class="lg:w-(--sidebar-w-inner) w-full shrink-0 lg:border-b-6 pb-main font-tz-mono text-intro lowercase text-center text-pretty hyphens-none ">{page.data.pageData.title}</h1>
        <h2 class="lg:w-auto w-full font-tz border-b-6 text-intro text-pretty hyphens-none max-w-300 mr-auto pb-main lg:pr-lg">{@html page.data.pageData.intro}</h2>
    </header>
    <!-- page -->
    <div class="mx-main">
        {@render children()}
    </div>
</article>

<script>
    import { page } from '$app/state';
    let {children} = $props()
</script>
<article class="pt-[12px] p-main h-[200vh]">
    <header class="pt-25 pb-main font-tz  font-bold text-intro text-(--thm) border-b-6 ">
        <h2 class="lg:w-2/3 text-pretty hyphens-none max-w-250 mr-auto">{page.data.pageData.intro}</h2>
    </header>
    {@render children()}
</article>

<script lang="ts">
    // 1. internal
    import { consent } from '#lib/analytics/consent.js';
    import { page } from '$app/state';
	import { resolve } from '$app/paths';
    import { localizeHref } from '#lib/paraglide/runtime.js';
    import { m } from '#lib/paraglide/messages.js';

    // 2. components
    import Socials from '#lib/components/Socials.svelte'
    import Subscribe from '#lib/components/Subscribe.svelte'
    import Ooo from '#lib/components/Ooo.svelte'

    // 3. state
</script>


<footer class=" z-800 relative bg-linear-to-b from-transparent  via-(--thm) to-(--thm)" style:--thm={page.data.theme || 'var(--color-cyan-400)'}>

    <!-- Page ref -->
    <!-- {#key page.data.pageData?.id}
    {#if page.data.pageData?.pageref?.length}
        {const refs = page.data.pageData?.pageref}
        <div class="page-subtitle bg-grey-400 text-black">{m.page_ref_label()}</div>
        <div class="page-ref flex flex-row flex-wrap justify-center gap-x-intro gap-y-px py-px">
            {#each refs as ref, i (i)}
                {const label = ref.label ? textSplit(ref.label) : textSplit(ref.title)}
                <a class="font-black text-xl flex justify-center opacity-85 hover:opacity-100 flex-wrap  " href={resolve(localizeHref('/' + ref.id ))} >
                    {#each label as word, i (i)}
                        <span class="brick bg-black text-white">{word}</span>
                    {/each}
                </a>
            {/each}
        </div>
    {/if}
    {/key} -->

    <!-- footer content -->
    <div class="p-main text-black min-h-[30vh] w-full h-full gap-main relative flex">
        <!-- menu -->
        <nav aria-label={m.footer_nav_aria()} class="border-t-6 w-full h-full flex flex-col flex-wrap md:flex-col justify-between items-between gap-y-main">
            <!-- subscribe -->
            <div class=" mr-auto w-full">
                <Subscribe />
            </div>

            <!-- nav -->
            {#if page.data.layoutData?.footermenu}
            <ul class="nav-prim">
                {#each page.data.layoutData?.footermenu ?? [] as child, i (i)}
                <li><a href={resolve(localizeHref('/' + (child.id === 'home' ? '' : child.id)))}>{child.title}</a></li>
                {/each}
            </ul>
            {/if}
            <!-- socials -->
           	<div class="flex justify-center">
                <Socials platforms={page.data.layoutData?.platforms} />
           	</div>
            <!-- sec/ter nav -->
            <div class="flex justify-start gap-main w-full">
                <ul class="nav-sec">
            		<li>&copy; {new Date().getFullYear()} overtoon</li>
                    <li><a href="/sitemap.xml" data-sveltekit-reload>sitemap</a></li>
                    <li><button onclick={consent.show} class="cookietoggle">Cookie-instellingen</button></li>
                </ul>
            	<ul class="nav-ter">
            		<li>Webdesign: <a href="https://studiodier.com" target="_blank">Studio Dier</a></li>
            	</ul>
            </div>
        </nav>
        <!-- Ooo -->
        <div class="w-(--sidebar-w-inner) border-t-6 shrink-0">
            <Ooo footer />
        </div>
    </div>
</footer>

<style>
   	@reference '#lib/styles/app.css';
    .nav-prim{
        @apply w-full flex flex-col flex-wrap gap-x-main text-md font-normal lowercase leading-tight font-tz text-left;
    }
    .nav-sec{
        @apply flex flex-row font-bold justify-center gap-x-main text-sm text-black/30;
    }
    .nav-ter{
        @apply flex flex-row font-bold justify-center gap-x-main text-sm text-black/30;
    }
</style>

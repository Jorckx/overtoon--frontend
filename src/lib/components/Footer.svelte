<script lang="ts">
    // 1. internal
    import { consent } from '#lib/analytics/consent.js';
    import { page } from '$app/state';
	import { resolve } from '$app/paths';
    import { localizeHref } from '#lib/paraglide/runtime.js';
    import { m } from '#lib/paraglide/messages.js';

    // 2. components
    import Subscribe from '#lib/components/Subscribe.svelte'
    // import Ooo from '#lib/components/Ooo.svelte'

    // 3. state
</script>


<footer class="bg-linear-to-t from-white  via-(--thm) to-(--thm) z-800 relative" style:--thm={page.data.theme || 'var(--color-cyan-400)'}>

    <!-- footer content -->
    <div class="p-main pt-0 text-black min-h-[30vh] w-full h-full gap-main relative flex">
        <!-- menu -->
        <nav aria-label={m.footer_nav_aria()} class="lg:border-t-6 border-t-4 w-full h-full flex flex-col flex-wrap md:flex-col justify-between items-between gap-y-main">
            <!-- subscribe -->
            <div class=" mr-auto w-full">
                <p class="font-tz text-md">{m.subscribe_footer_text()}</p>
                <Subscribe />
            </div>

            <div class="flex gap-md justify-start items-end leading-tight">
                <!-- nav -->
                {#if page.data.layoutData?.footermenu}
                <ul class="nav-prim">
                    {#each page.data.layoutData?.footermenu ?? [] as child, i (i)}
                    <li><a href={resolve(localizeHref('/' + (child.id === 'home' ? '' : child.id)))}>{child.title}</a></li>
                    {/each}
                </ul>
                {/if}
                <!-- socials -->
               	<div class="text-black/35">
                   	{#each page.data.layoutData?.social as social, i (i)}
                		<a
                			href={social.url}
                			target="_blank"
                			rel="noopener noreferrer"
                			class="block font-tz text-md"
                			aria-label="social {social.platform}"
                		>
                		    {social.platform}
                		</a>
                	{/each}
               	</div>
            </div>
            <!-- sec/ter nav -->
            <div class="flex flex-col lg:flex-row justify-start items-start gap-x-main gp-y-sm w-full">
                <ul class="nav-sec">
            		<li>&copy; {new Date().getFullYear()} Overtoon</li>
                    <li><a href={resolve("/sitemap.xml")} data-sveltekit-reload>sitemap</a></li>
                    <li><a href="/privacy-policy" data-sveltekit-reload>Privacy policy</a></li>
                    <li><button onclick={consent.show} class="cookietoggle">cookie-instellingen</button></li>
                </ul>
            	<ul class="nav-ter">
            		<li>webdesign / development by <a href="https://studiodier.com" target="_blank">Studio Jore Dierckx</a></li>
            	</ul>
            </div>
        </nav>
        <div class="lg:block hidden w-(--sidebar-w-inner) border-t-6 shrink-0">
        <!-- Ooo drops here -->
        </div>
    </div>
</footer>

<style>
   	@reference '#lib/styles/app.css';
    /*footer::before{
        content: '';
        @apply bg-linear-to-b from-transparent  via-(--thm) to-(--thm)  h-50 w-full block;
    }*/
    .nav-prim{
        @apply flex flex-col flex-wrap gap-x-main text-md font-normal lowercase leading-tight font-tz text-left;
    }
    .nav-sec{
        @apply flex flex-col lg:flex-row font-tz justify-center gap-x-main text-sm text-black/30;
    }
    .nav-ter{
        @apply flex flex-row flex-wrap font-tz justify-center gap-x-main text-sm text-black/30;
    }
</style>

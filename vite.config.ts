import { paraglideVitePlugin } from '@inlang/paraglide-js';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import * as child_process from 'node:child_process';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
      },
      // for the cache-strategy we need the version settings in the config to load the new Data.json via version.json
      version: {
        //
        name: child_process.execSync('git rev-parse HEAD').toString().trim(),
        // Poll check: the client requests /_app/version.json every 60 seconds.
        // If the version has changed, the next link click does a full page load
        // instead of a client-side navigation.
    		pollInterval: 60_000
      },
			adapter: adapter()
		}),

		paraglideVitePlugin({
			project: './project.inlang',
			outdir: './src/lib/paraglide',
			emitTsDeclarations: true,
			// Locale comes from the URL only (en unprefixed, /nl/... prefixed). No cookie, so CDN caching stays valid.
			strategy: ['url', 'baseLocale']
		})
	]
});

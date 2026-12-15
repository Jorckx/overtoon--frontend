<!-- Image.svelte -->
<script lang="ts">
    import type { imageType } from "#lib/queries/index.js";
	import VideoPlayer from "#lib/components/video/VideoPlayer.svelte";

	const defaultObjectPosition = 'center'
	const focusPattern = /^\d{1,3}(\.\d+)?% \d{1,3}(\.\d+)?%$/

	interface Props {
		image?: imageType;
		/** External image instead of `image` */
		web?: boolean;
		websrc?: string;
		webalt?: string;
		/** Optional aspect-ratio override ('16/9', 1.5 …). Omit to fill the parent. */
		ratio?: string | number;
		fit?: string;
		sizes?: string;
		maxh?: string,
		eager?: boolean;
		delay?: number;
		/** video */
		muted?: boolean,
		autoplay?: boolean,
		loop?: boolean,
		playsinline?: boolean,
		controls?: boolean,
		pointer?: boolean,
		onload?: () => void;
	}

	let {
		image,
		web = false,
		websrc = '',
		webalt = '',
		ratio,
		fit = 'cover',
		sizes = '100vw',
		maxh,
		eager = false,
		delay = 0,
		muted = true,
        autoplay = true,
        loop = true,
        playsinline =true,
        controls = false,
        pointer,
		onload
	}: Props = $props();

	let imgEl: HTMLImageElement | undefined = $state();
	let loaded = $state(false);

	const src = $derived(web ? websrc : (image?.srcset?.split(' ')[0] ?? ''));
	const alt = $derived(web ? webalt : image?.alt || image?.name || '');
	const objectPosition = $derived(
		!web && fit === 'cover' && image?.focus && focusPattern.test(image.focus)
			? image.focus
			: defaultObjectPosition
	)
	const isVideo = $derived(!web && image?.type === 'video');

	function handleLoad() {
		loaded = true;
		onload?.();
	}

	// Cached images can finish before the handler is attached
	$effect(() => {
		if (imgEl?.complete && imgEl.naturalWidth > 0) loaded = true;
	});
</script>

{#if isVideo && controls}

	<VideoPlayer
		src={image?.url}
		poster={image?.poster ?? undefined}
		{muted}
		{autoplay}
		{loop}
		{playsinline}
		{fit}
		{objectPosition}
		{ratio}
		{maxh}
	/>
{:else if isVideo}
	<video
		src={image?.url}
		disablepictureinpicture
		oncontextmenu={(event) => event.preventDefault()}
		poster={image?.poster ?? undefined}
		{muted}
		{autoplay}
		{loop}
		{playsinline}
		style:object-fit={fit}
		style:object-position={objectPosition}
		style:aspect-ratio={ratio}
		style:height={ratio ? 'auto' : undefined}
		style:max-height={maxh}
		style:pointer-events={!pointer ? 'none' : 'inherit'}
		onloadedmetadata={handleLoad}
	>
		<track kind="captions" />
	</video>
{:else if src}
	<picture>
		<!-- {#if !web && image?.webp}
			<source srcset={image.webp} {sizes} type="image/webp" />
		{/if} -->
		<img
			bind:this={imgEl}
			{src}
			srcset={!web ? image?.srcset : undefined}
			{sizes}
			{alt}
			width={!web ? image?.width : undefined}
			height={!web ? image?.height : undefined}
			loading={eager ? 'eager' : 'lazy'}
			fetchpriority={eager ? 'high' : 'auto'}
			decoding="async"
			class:loaded
			style:object-fit={fit}
			style:object-position={objectPosition}
			style:aspect-ratio={ratio}
			style:height={ratio && ratio !== 'inherit' ? 'auto' : undefined}
			style:--maxh={maxh}
			style:transition-delay="{delay}s"
			style:pointer-events={!pointer ? 'none' : 'inherit'}
			onload={handleLoad}
			onerror={() => console.warn('Failed to load image:', src)}
		/>
	</picture>
{/if}

<style>
	/* picture adds no box: img sizes against the real parent */
	picture {
		display: contents;
	}

	img,
	video {
		display: block;
		width: 100%;
		height: 100%;
		max-height: var(--maxh);
	}

	img {
		opacity: 0;
		transition: opacity 600ms ease-in;
		transition-delay: 800ms;
	}
	img.loaded {
		opacity: 1;
	}
</style>

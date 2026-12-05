<!-- VideoPlayer.svelte -->
<script lang="ts">
	import VideoControls from '#lib/components/video/VideoControls.svelte'

	type Props = {
		src?: string
		poster?: string,
		muted?: boolean
		autoplay?: boolean
		loop?: boolean
		playsinline?: boolean
		fit?: string
		objectPosition?: string
		ratio?: string | number
		maxh?: string
	}

	let {
		src,
		poster,
		muted = false,
		autoplay = false,
		loop = false,
		playsinline = true,
		fit = 'contain',
		objectPosition,
		ratio,
		maxh
	}: Props = $props()

	let video: HTMLVideoElement | undefined = $state()
	let container: HTMLElement | undefined = $state()
</script>

<div class="player group relative w-fit max-w-full bg-black" bind:this={container}>
	<video
		bind:this={video}
		controlslist="nodownload"
		disablepictureinpicture
		disableremoteplayback
		oncontextmenu={(event) => event.preventDefault()}
		{src}
		{muted}
		{autoplay}
		{loop}
		{playsinline}
		poster={poster}
		style:height={ratio ? 'auto' : undefined}
		style:object-fit={fit}
		style:object-position={objectPosition}
		style:aspect-ratio={ratio}
		style:max-height={maxh}
	>
		<track kind="captions" />
	</video>
	<div class="group-hover:opacity-100 opacity-0 duration-300">
	<VideoControls {video} {container} />
	</div>
</div>

<style>
	video {
		-webkit-touch-callout: none; /* iOS long-press menu */
		user-select: none;
	}
</style>

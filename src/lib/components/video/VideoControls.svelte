<!-- VideoControls.svelte -->
<script lang="ts" module>
    import SoundOff from "#lib/components/icon/video/SoundOff.svelte"
    import SoundOn from "#lib/components/icon/video/SoundOn.svelte"
	import Fullscreen from "#lib/components/icon/video/Fullscreen.svelte";
	// import { m } from "#lib/paraglide/messages.js";
	const secondsPerMinute = 60
	const labels = {
		play: 'play',
		pause: 'pause',
		mute: 'mute',
		unmute: 'unmute',
		fullscreen: 'full',
		seek: 'Seek',
		time: 'Playback position'
	}

	function formatTime(seconds: number) {
		const total = Number.isFinite(seconds) ? Math.floor(seconds) : 0
		const rest = total % secondsPerMinute
		return `${Math.floor(total / secondsPerMinute)}:${String(rest).padStart(2, '0')}`
	}
</script>

<script lang="ts">
	type Props = {
		video: HTMLVideoElement | undefined
		container?: HTMLElement
	}

	let { video, container }: Props = $props()

	// let paused = $state(true)
	let muted = $state(false)
	let currentTime = $state(0)
	let duration = $state(0)

	// const progress = $derived(duration ? (currentTime / duration) * 100 : 0)
	// const timeText = $derived(`${formatTime(currentTime)} of ${formatTime(duration)}`)

	function sync() {
		if (!video) return
		// paused = video.paused
		muted = video.muted
		currentTime = video.currentTime
		duration = video.duration
	}

	$effect(() => {
		if (!video) return
		const events = ['play', 'pause', 'timeupdate', 'loadedmetadata', 'volumechange', 'durationchange']
		for (const name of events) video.addEventListener(name, sync)
		sync()
		return () => {
			for (const name of events) video?.removeEventListener(name, sync)
		}
	})

	// function handleToggle() {
	// 	if (!video) return
	// 	if (video.paused) video.play()
	// 	else video.pause()
	// }

	function handleMute() {
		if (video) video.muted = !video.muted
	}

	// function handleSeek(event: Event & { currentTarget: HTMLInputElement }) {
	// 	if (video) video.currentTime = event.currentTarget.valueAsNumber
	// }

	function handleFullscreen() {
		const target = container ?? video
		if (document.fullscreenElement) document.exitFullscreen()
		else target?.requestFullscreen()
	}
	function handleReplay() {
		if (!video) return
		video.currentTime = 0
		video.play()
	}
</script>

<div
	class="controls absolute inset-x-0 bottom-0 flex p-main text-sm items-stretch justify-end gap-main bg-transparent text-white font-black lowercase"
>
	<!-- <button type="button" class="control" onclick={handleToggle} aria-pressed={!paused}>
		{paused ? 'play' : 'pause'}
	</button> -->
	<!-- <input
		type="range"
		class="seek"
		min="0"
		max={duration || 0}
		step="any"
		value={currentTime}
		style:--progress="{progress}%"
		aria-label={labels.seek}
		aria-valuetext={timeText}
		oninput={handleSeek}
	/> -->
	<span class="control fixed top-main tabular-nums max-sm:hidden flex items-center text-sm" aria-hidden="true">
		{formatTime(currentTime)} / {formatTime(duration)}
	</span>
	<button type="button" class="control" onclick={handleReplay}>
		replay
	</button>
	<button type="button" class="control flex items-center" onclick={handleMute} aria-pressed={muted}>
		{#if muted}
		sound on
		{:else}
		sound off
		{/if}
	</button>
	<button type="button" class="control" onclick={handleFullscreen}>
		fullscreen
	</button>
</div>

<style>
	@reference '#lib/styles/app.css';

	.control {
		@apply cursor-pointer leading-tight text-white font-normal font-tz text-shadow-2xs text-shadow-black;
	}
	button.control:hover {
		@apply  text-white;
	}
	.control:focus-visible,
	.seek:focus-visible {
		@apply outline-2 -outline-offset-2 outline-white;
	}

	.seek {
		@apply min-h-11 min-w-0 flex-1 cursor-pointer appearance-none bg-transparent px-main;
	}
	.seek::-webkit-slider-runnable-track {
		height: 0.5rem;
		background: linear-gradient(to right, white var(--progress), rgb(255 255 255 / 0.3) var(--progress));
	}
	.seek::-moz-range-track {
		height: 0.5rem;
		background: linear-gradient(to right, white var(--progress), rgb(255 255 255 / 0.3) var(--progress));
	}
	.seek::-webkit-slider-thumb {
		@apply appearance-none bg-white;
		width: 0.5rem;
		height: 1.25rem;
		margin-top: -0.375rem;
	}
	.seek::-moz-range-thumb {
		@apply rounded-none border-0 bg-white;
		width: 0.5rem;
		height: 1.25rem;
	}

	/* pointer devices: reveal on hover/focus, touch keeps them visible */
	@media (hover: hover) {
		.controls {
			opacity: 1;
			transition: opacity 200ms ease-in-out;
		}
		:global(.player:hover) .controls,
		:global(.player:focus-within) .controls {
			opacity: 1;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.controls {
			transition: none;
		}
	}
</style>

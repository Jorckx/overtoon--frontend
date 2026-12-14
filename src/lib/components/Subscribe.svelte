<script lang="ts">
	import { m } from "#lib/paraglide/messages.js";

	let email = $state('');
	let status = $state<'idle' | 'loading' | 'success' | 'error'>('idle');
	let message = $state('');

	function toResponse(value: unknown): { result?: unknown } {
		return typeof value === 'object' && value !== null && 'result' in value
			? { result: value.result }
			: {};
	}


	async function onsubmit(e: SubmitEvent) {
		e.preventDefault();
		status = 'loading';
		try {
			const res = await fetch('/api/mailchimp', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email })
			});
			const data = toResponse(await res.json());

			if (data.result === 'success') {
				status = 'success';
				message = `${m.subscribe_msg_success()}`;
				email = '';
			} else if (data.result === 'exists') {
				status = 'error';
				message = `${m.subscribe_msg_error_exists()}`;
			} else if (data.result === 'blocked') {
				status = 'error';
				message = `${m.subscribe_msg_error_blocked()}`;
			} else {
				status = 'error';
				message = `${m.subscribe_error()}`;
			}
		} catch {
			status = 'error';
			message = `${m.subscribe_error_catch()}`;
		}
	}
</script>

<div class="subscribe">
	<form class="subscribe-form" {onsubmit}>
		<input
			type="email"
			name="EMAIL"
			class="subscribe-input"
			placeholder={m.subscribe_mail()}
			required
			bind:value={email}
			disabled={status === 'loading'}
		/>
		<button type="submit" class="subscribe-button" disabled={status === 'loading'}>
			{m.subscribe()}
		</button>
	</form>
	{#if message}
		<p class="subscribe-message" role="status" data-status={status}>{message}</p>
	{/if}
</div>

<style lang="postcss">
   	@reference '#lib/styles/app.css';
    .subscribe {
        @apply  mr-auto relative text-black w-full font-bold max-w-160;
	}
	.subscribe-message {
	    @apply mt-sm text-sm text-black/35 font-tz;
	}
	.subscribe-form {
	    @apply grid grid-cols-[1fr_auto] gap-x-main items-end ;
	}
	input[type='email'] {
	    @apply leading-loose border-b border-b-black/30 text-black/60 text-sm font-tz-mono;
	}
	input[type='email']:active,
	input[type='email']:target,
	input[type='email']:focus {
	    @apply outline-none text-black border-black/50 bg-transparent ;
	}
	.subscribe-button {
	    @apply text-sm cursor-pointer font-bold  font-marfa;
	}
</style>

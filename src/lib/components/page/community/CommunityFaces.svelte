<script lang="ts">
	import { onMount } from 'svelte';
	import { COMMUNITY_MEMBERS, type CommunityMember } from '$lib/community-members';

	const SLOTS = Math.min(12, COMMUNITY_MEMBERS.length);
	const SWAP_INTERVAL_MS = 2600;

	let visible = $state<CommunityMember[]>(COMMUNITY_MEMBERS.slice(0, SLOTS));
	let fadingSlot = $state<number | null>(null);
	let failedImages = $state<Record<string, boolean>>({});
	let nextIndex = SLOTS;
	let lastSlot = -1;

	function initials(name: string): string {
		return name
			.split(/\s+/)
			.filter(Boolean)
			.slice(0, 2)
			.map((part) => part[0]?.toUpperCase())
			.join('');
	}

	function swapOne() {
		if (COMMUNITY_MEMBERS.length <= SLOTS) return;
		let slot = Math.floor(Math.random() * SLOTS);
		if (slot === lastSlot) slot = (slot + 1) % SLOTS;
		lastSlot = slot;
		fadingSlot = slot;
		setTimeout(() => {
			const shown = new Set(visible.map((member) => member.name));
			let candidate = COMMUNITY_MEMBERS[nextIndex % COMMUNITY_MEMBERS.length];
			let guard = 0;
			while (shown.has(candidate.name) && guard < COMMUNITY_MEMBERS.length) {
				nextIndex += 1;
				candidate = COMMUNITY_MEMBERS[nextIndex % COMMUNITY_MEMBERS.length];
				guard += 1;
			}
			nextIndex += 1;
			visible[slot] = candidate;
			fadingSlot = null;
		}, 450);
	}

	onMount(() => {
		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduceMotion) return;
		const timer = setInterval(swapOne, SWAP_INTERVAL_MS);
		return () => clearInterval(timer);
	});
</script>

<section class="faces" aria-labelledby="faces-heading">
	<div class="faces__text">
		<p class="faces__eyebrow">Our community</p>
		<h2 id="faces-heading">The people behind the DevRel Foundation</h2>
		<p>
			Hosts who moderate our Touchpoints, practitioners who share their work, and contributors who
			shape discussions and resources on GitHub. Everyone here moves the mission forward.
		</p>
		<a class="faces__cta" href="/join">Get involved</a>
	</div>

	<ul class="faces__grid">
		{#each visible as member, slot (slot)}
			<li class="faces__item" class:is-fading={fadingSlot === slot}>
				<a
					href={member.url}
					target={member.url.startsWith('http') ? '_blank' : undefined}
					rel={member.url.startsWith('http') ? 'noopener noreferrer' : undefined}
					aria-label="{member.name}, {member.roles.join(', ')}"
				>
					{#if !failedImages[member.image]}
						<img
							src={member.image}
							alt=""
							width="96"
							height="96"
							loading="lazy"
							referrerpolicy="no-referrer"
							onerror={() => (failedImages[member.image] = true)}
						/>
					{:else}
						<span class="faces__initials" aria-hidden="true">{initials(member.name)}</span>
					{/if}
					<span class="faces__label" aria-hidden="true">
						<strong>{member.name}</strong>
						<span>{member.roles.join(' · ')}</span>
					</span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<style>
	.faces {
		display: grid;
		grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
		gap: var(--space-xl);
		align-items: center;
		margin-bottom: var(--space-2xl);
	}

	.faces__eyebrow {
		margin: 0;
		font-size: var(--step--1);
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--color-link);
	}

	.faces h2 {
		margin: var(--space-2xs) 0 var(--space-s);
		font-size: var(--step-3);
		color: var(--color-text);
	}

	.faces__text p:not(.faces__eyebrow) {
		margin: 0 0 var(--space-m);
		font-size: var(--step-0);
		line-height: 1.6;
		color: var(--color-text);
	}

	.faces__cta {
		display: inline-block;
		padding: var(--space-xs) var(--space-l);
		border-radius: var(--radius-pill);
		background: var(--color-button-background);
		color: var(--color-button-text);
		font-weight: 600;
		text-decoration: none;
	}

	.faces__grid {
		list-style: none;
		margin: 0;
		padding: 0 0 var(--space-m);
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: var(--space-s);
	}

	.faces__item:nth-child(even) {
		transform: translateY(var(--space-m));
	}

	.faces__item a {
		position: relative;
		display: block;
		aspect-ratio: 1;
		border-radius: 50%;
		text-decoration: none;
	}

	.faces__item img,
	.faces__initials {
		display: block;
		width: 100%;
		height: 100%;
		border-radius: 50%;
		object-fit: cover;
		border: 3px solid var(--color-background-secondary-2);
		background: var(--color-background-secondary-1);
		box-sizing: border-box;
		transition:
			opacity 0.45s ease,
			transform 0.45s ease,
			border-color 0.2s ease;
	}

	.faces__initials {
		display: grid;
		place-items: center;
		font-weight: 700;
		font-size: var(--step-1);
		color: var(--color-link);
	}

	.faces__item.is-fading img,
	.faces__item.is-fading .faces__initials {
		opacity: 0;
		transform: scale(0.85);
	}

	.faces__item a:hover img,
	.faces__item a:focus-visible img {
		border-color: var(--color-link);
	}

	.faces__label {
		position: absolute;
		left: 50%;
		bottom: -0.5rem;
		transform: translate(-50%, 100%);
		z-index: 2;
		display: none;
		flex-direction: column;
		align-items: center;
		min-width: max-content;
		padding: 0.25rem var(--space-xs);
		border-radius: var(--radius-m);
		background: var(--color-text);
		color: var(--color-background);
		font-size: var(--step--1);
		line-height: 1.3;
		text-align: center;
	}

	.faces__item a:hover .faces__label,
	.faces__item a:focus-visible .faces__label {
		display: flex;
	}

	@media (max-width: 800px) {
		.faces {
			grid-template-columns: 1fr;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.faces__item img,
		.faces__initials {
			transition: none;
		}
	}
</style>

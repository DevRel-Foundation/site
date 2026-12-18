<script lang="ts">
	import NextTouchpoint from '$lib/components/page/touchpoints/NextTouchpoint.svelte';
	import { MotifConcentricCircles } from '$lib/components/ui/atoms/motifs';
	import {
		DEVREL_TRACK_DISCUSSION_URL,
		GOVERNANCE_DISCUSSIONS_URL,
		OSS_NA_CFP_URL,
		OSS_NA_URL,
		UNCONFERENCE_DISCUSSION_URL,
		YOUTUBE_URL
	} from '$lib/community';

	const OSS_NA_IMAGE =
		'https://events.linuxfoundation.org/wp-content/uploads/2026/11/oss-eoss-na-27-snackable.jpg';

	const gatheringExamples = [
		{
			name: 'Open Source Summit',
			host: 'The Linux Foundation',
			href: 'https://events.linuxfoundation.org/open-source-summit-north-america/',
			logo: 'https://events.linuxfoundation.org/wp-content/uploads/2022/11/OSS-logo-NA-white-H.svg'
		},
		{
			name: 'KubeCon + CloudNativeCon',
			host: 'Cloud Native Computing Foundation (CNCF)',
			href: 'https://events.linuxfoundation.org/kubecon-cloudnativecon-north-america/',
			logo: 'https://events.linuxfoundation.org/wp-content/uploads/2024/04/kcna26-white.svg'
		},
		{
			name: 'PyTorch Conference',
			host: 'PyTorch Foundation',
			href: 'https://events.linuxfoundation.org/pytorch-conference/',
			logo: 'https://events.linuxfoundation.org/wp-content/uploads/2023/10/PyTorch_Conference_2023_horizontal_logo_white.svg'
		},
		{
			name: 'AGNTCon + MCPCon',
			host: 'Agentic AI Foundation (AAIF)',
			href: 'https://events.linuxfoundation.org/agntcon-mcpcon-north-america/',
			logo: 'https://events.linuxfoundation.org/wp-content/uploads/2026/04/AGNTCon-MCPCon-NA-White-Icon.svg'
		}
	];

	let failedLogos = $state<Record<string, boolean>>({});
	let ossImageFailed = $state(false);
</script>

<svelte:head>
	<title>Meetings and events | Developer Relations Foundation</title>
	<meta
		name="description"
		content="Where the DevRel Foundation community meets: biweekly online Community Touchpoints, the DevRel track at Open Source Summit 2027, and community-organized gatherings."
	/>
</svelte:head>

<div class="motif-section events-page">
	<MotifConcentricCircles />
	<div class="container">
		<h1>Meetings and events</h1>
		<p class="lead">
			The DevRel Foundation community meets online every two weeks and in person at the events where
			DevRel practitioners gather. Everyone is welcome.
		</p>

		<section class="events-section" aria-labelledby="online-heading">
			<p class="eyebrow">Online</p>
			<h2 id="online-heading">Community Touchpoints</h2>
			<div class="split">
				<div>
					<p>
						Open, biweekly calls at 13:00 UTC where practitioners share their work in show-and-tell
						sessions and open new topics for the community. Every session is recorded.
					</p>
					<div class="actions">
						<a class="btn-primary" href="/community/touchpoints">About Touchpoints</a>
						<a class="btn-secondary" href="/community/touchpoints/submit">Submit a session</a>
						<a class="btn-secondary" href="/calendar">Community calendar</a>
					</div>
					<p class="small">
						<a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer"
							>Watch past sessions on YouTube ↗</a
						>
					</p>
				</div>
				<NextTouchpoint />
			</div>
		</section>

		<section class="events-section" id="devrel-track" aria-labelledby="track-heading">
			<p class="eyebrow">In person · 2027</p>
			<h2 id="track-heading">DevRel track at Open Source Summit</h2>
			<div class="event-card">
				{#if !ossImageFailed}
					<a
						class="event-card__image"
						href={OSS_NA_URL}
						target="_blank"
						rel="noopener noreferrer"
						tabindex="-1"
						aria-hidden="true"
					>
						<img src={OSS_NA_IMAGE} alt="" loading="lazy" onerror={() => (ossImageFailed = true)} />
					</a>
				{/if}
				<div class="event-card__body">
					<h3>
						<a href={OSS_NA_URL} target="_blank" rel="noopener noreferrer"
							>Open Source Summit North America ↗</a
						>
					</h3>
					<p class="meta">May 17–19, 2027 · Vancouver, Canada</p>
					<p>
						<strong>What is Open Source Summit?</strong> It is the Linux Foundation's vendor-neutral
						conference for open source developers, maintainers, and community leaders. Its program covers
						topics such as Linux, security, cloud, open AI, and open source program management.
					</p>
					<p>
						In 2027 it includes a new DevRel track, shaped by the community in an
						<a href={DEVREL_TRACK_DISCUSSION_URL} target="_blank" rel="noopener noreferrer"
							>open discussion ↗</a
						>. Members of the community will be there as speakers, program committee members, and
						attendees. The track will also be part of Open Source Summit Europe and Japan in 2027.
					</p>
					<div class="actions">
						<a class="btn-primary" href={OSS_NA_CFP_URL} target="_blank" rel="noopener noreferrer"
							>Submit to the CFP ↗</a
						>
					</div>
				</div>
			</div>
		</section>

		<section class="events-section" id="gatherings" aria-labelledby="gatherings-heading">
			<p class="eyebrow">Self-organized</p>
			<h2 id="gatherings-heading">Organize a DevRel Foundation gathering</h2>
			<p>
				Going to a big event and want to meet other community members there? Anyone can organize a
				DevRel Foundation gathering, from a meetup or a hallway session to a dinner. Start a
				discussion on GitHub so others can join, help plan, and spread the word.
			</p>
			<p>For example, at events hosted by the Linux Foundation and its foundations:</p>
			<ul class="gathering-examples">
				{#each gatheringExamples as event (event.name)}
					<li>
						<a href={event.href} target="_blank" rel="noopener noreferrer">
							<span class="gathering-examples__logo">
								{#if !failedLogos[event.logo]}
									<img
										src={event.logo}
										alt={event.name}
										loading="lazy"
										onerror={() => (failedLogos[event.logo] = true)}
									/>
								{:else}
									<span class="gathering-examples__fallback">{event.name}</span>
								{/if}
							</span>
							<span class="gathering-examples__host">{event.host}</span>
						</a>
					</li>
				{/each}
			</ul>
			<div class="actions">
				<a
					class="btn-primary"
					href={GOVERNANCE_DISCUSSIONS_URL}
					target="_blank"
					rel="noopener noreferrer">Propose a gathering ↗</a
				>
			</div>
		</section>

		<section class="events-section" aria-labelledby="unconference-heading">
			<p class="eyebrow">Coming up</p>
			<h2 id="unconference-heading">2027 DRF Unconference</h2>
			<p>
				Topic proposals and votes are open. Anyone can propose a topic if they can commit to work on
				it.
				<a href={UNCONFERENCE_DISCUSSION_URL} target="_blank" rel="noopener noreferrer"
					>See how the unconference works ↗</a
				>
			</p>
		</section>
	</div>
</div>

<style>
	.events-page {
		position: relative;
	}

	.container {
		margin-bottom: var(--space-2xl);
	}

	.lead {
		font-size: var(--step-1);
		font-weight: 300;
		margin-bottom: var(--space-xl);
	}

	p {
		font-size: var(--step-0);
		line-height: 1.6;
	}

	.events-section {
		margin-bottom: var(--space-2xl);
	}

	.eyebrow {
		margin: 0;
		font-size: var(--step--1);
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--color-link);
	}

	h2 {
		margin: var(--space-2xs) 0 var(--space-s);
		font-size: var(--step-3);
	}

	.split {
		display: grid;
		grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
		gap: var(--space-l);
		align-items: start;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-s);
		margin-top: var(--space-m);
	}

	.btn-primary,
	.btn-secondary {
		padding: var(--space-xs) var(--space-l);
		border-radius: var(--radius-pill);
		font-weight: 600;
		line-height: 1.2;
		text-decoration: none;
	}

	.btn-primary {
		background: var(--color-button-background);
		color: var(--color-button-text);
	}

	.btn-secondary {
		border: 1px solid var(--color-link);
		color: var(--color-link);
	}

	.small {
		margin-top: var(--space-s);
		font-size: var(--step--1);
	}

	.event-card {
		display: grid;
		grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
		gap: var(--space-l);
		align-items: start;
		padding: var(--space-l);
		border-radius: var(--radius-l);
		border: var(--border-thickness) solid var(--color-background-secondary-2);
		background: var(--color-background-secondary-1);
	}

	.event-card__image img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: var(--radius-m);
	}

	.event-card__body p {
		margin: 0 0 var(--space-s);
	}

	.gathering-examples {
		list-style: none;
		margin: var(--space-s) 0 var(--space-m);
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
		gap: var(--space-s);
	}

	.gathering-examples a {
		display: flex;
		flex-direction: column;
		height: 100%;
		overflow: hidden;
		border-radius: var(--radius-m);
		border: var(--border-thickness) solid var(--color-background-secondary-2);
		color: var(--color-text);
		text-decoration: none;
		transition: border-color 0.15s ease;
	}

	.gathering-examples a:hover,
	.gathering-examples a:focus-visible {
		border-color: var(--color-link);
	}

	.gathering-examples__logo {
		display: grid;
		place-items: center;
		height: 6rem;
		padding: var(--space-s) var(--space-m);
		background: #222222;
		box-sizing: border-box;
	}

	.gathering-examples__logo img {
		max-width: 100%;
		max-height: 3.25rem;
		width: auto;
		height: auto;
	}

	.gathering-examples__fallback {
		color: #ffffff;
		font-weight: 700;
		text-align: center;
	}

	.gathering-examples__host {
		padding: var(--space-xs) var(--space-s);
		font-size: var(--step--1);
		color: var(--color-text-secondary);
	}

	.event-card h3 {
		margin: 0;
		font-size: var(--step-2);
	}

	.meta {
		margin: var(--space-3xs, 0.25rem) 0 var(--space-s);
		color: var(--color-text-secondary);
	}

	@media (max-width: 800px) {
		.split,
		.event-card {
			grid-template-columns: 1fr;
		}
	}
</style>

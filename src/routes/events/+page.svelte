<script lang="ts">
	import { MotifConcentricCircles } from '$lib/components/ui/atoms/motifs';
	import {
		DEVREL_TRACK_DISCUSSION_URL,
		GOVERNANCE_DISCUSSIONS_URL,
		OSS_NA_CFP_URL,
		OSS_NA_URL,
		YOUTUBE_URL
	} from '$lib/community';

	const OSS_NA_IMAGE =
		'https://events.linuxfoundation.org/wp-content/uploads/2026/11/oss-eoss-na-27-snackable.jpg';

	const recentSessions = [
		{
			id: 'zQ1Sl9VB6NQ',
			title: "Measure, don't guess: Agent Experience in DevRel",
			speakers: 'Waldek Mastykarz and Garry Trinder'
		},
		{
			id: 'bynZny8562Y',
			title: 'Describe your event once: The OpenTechEvents Specification',
			speakers: 'Raúl Jiménez Ortega'
		},
		{
			id: 'gBekeTU86FA',
			title: 'From Slides to Websites',
			speakers: 'Kate Astrid'
		},
		{
			id: 'J0oPv6MzraY',
			title: 'The Infrastructure Factory',
			speakers: 'Max Körbächer'
		}
	];

	const GATHERING_IMAGE =
		'https://events.linuxfoundation.org/wp-content/uploads/2025/05/54397619895_d063f8d709_c.jpg';

	let ossImageFailed = $state(false);
	let gatheringImageFailed = $state(false);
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
			<div class="event-card">
				<a
					class="collage"
					href={YOUTUBE_URL}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="Watch past Community Touchpoints on YouTube"
				>
					{#each recentSessions as session (session.id)}
						<img src="https://i.ytimg.com/vi/{session.id}/mqdefault.jpg" alt="" loading="lazy" />
					{/each}
				</a>
				<div class="event-card__body">
					<h3><a href="/community/touchpoints">Community Touchpoints</a></h3>
					<p class="meta">Biweekly · 13:00 UTC · Online</p>
					<p>
						Open calls where practitioners share their work in show-and-tell sessions and open new
						topics for the community. Every session is recorded and published on
						<a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">YouTube ↗</a>.
					</p>
					<div class="actions">
						<a class="btn-primary" href="/community/touchpoints">About Touchpoints</a>
						<a class="text-link" href="/community/touchpoints/submit">Submit a session →</a>
					</div>
				</div>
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
			<div class="event-card">
				{#if !gatheringImageFailed}
					<div class="event-card__image">
						<img
							src={GATHERING_IMAGE}
							alt="A group of attendees sitting in a circle talking at a Linux Foundation event"
							loading="lazy"
							onerror={() => (gatheringImageFailed = true)}
						/>
					</div>
				{/if}
				<div class="event-card__body">
					<p>
						Going to a big event and want to meet other community members there? Anyone can organize
						a DevRel Foundation gathering, from a meetup or a hallway session to a dinner. Start a
						discussion on GitHub so others can join, help plan, and spread the word.
					</p>
					<div class="actions">
						<a
							class="btn-primary"
							href={GOVERNANCE_DISCUSSIONS_URL}
							target="_blank"
							rel="noopener noreferrer">Propose a gathering ↗</a
						>
					</div>
				</div>
			</div>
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

	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-s);
		margin-top: var(--space-m);
	}

	.btn-primary {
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

	.text-link {
		align-self: center;
		color: var(--color-link);
		font-weight: 600;
		text-decoration: none;
	}

	.text-link:hover {
		text-decoration: underline;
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

	.collage {
		align-self: center;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-2xs);
		overflow: hidden;
		border-radius: var(--radius-m);
	}

	.collage img {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		object-position: center;
		transition: opacity 0.15s ease;
	}

	.collage:hover img,
	.collage:focus-visible img {
		opacity: 0.85;
	}

	.event-card__image {
		align-self: center;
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

	.event-card h3 {
		margin: 0;
		font-size: var(--step-2);
	}

	.meta {
		margin: var(--space-3xs, 0.25rem) 0 var(--space-s);
		color: var(--color-text-secondary);
	}

	@media (max-width: 800px) {
		.event-card {
			grid-template-columns: 1fr;
		}
	}
</style>

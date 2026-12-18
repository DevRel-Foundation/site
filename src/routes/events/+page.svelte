<script lang="ts">
	import NextTouchpoint from '$lib/components/page/touchpoints/NextTouchpoint.svelte';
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
						<a class="text-link" href="/community/touchpoints/submit">Submit a session →</a>
					</div>
				</div>
				<NextTouchpoint />
			</div>

			<h3 class="sessions-heading">Recent sessions</h3>
			<ul class="sessions">
				{#each recentSessions as session (session.id)}
					<li>
						<a
							href="https://www.youtube.com/watch?v={session.id}"
							target="_blank"
							rel="noopener noreferrer"
						>
							<img
								src="https://i.ytimg.com/vi/{session.id}/hqdefault.jpg"
								alt=""
								loading="lazy"
								width="480"
								height="360"
							/>
							<span class="sessions__title">{session.title}</span>
							<span class="sessions__speakers">{session.speakers}</span>
						</a>
					</li>
				{/each}
			</ul>
			<p class="small">
				<a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer"
					>All sessions on YouTube ↗</a
				>
			</p>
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
			<div class="actions">
				<a
					class="btn-primary"
					href={GOVERNANCE_DISCUSSIONS_URL}
					target="_blank"
					rel="noopener noreferrer">Propose a gathering ↗</a
				>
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

	.sessions-heading {
		margin: var(--space-l) 0 var(--space-s);
		font-size: var(--step-1);
	}

	.sessions {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--space-m);
	}

	.sessions a {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		color: var(--color-text);
		text-decoration: none;
	}

	.sessions img {
		display: block;
		width: 100%;
		height: auto;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		margin-bottom: var(--space-2xs);
		border-radius: var(--radius-m);
		border: var(--border-thickness) solid var(--color-background-secondary-2);
		transition: border-color 0.15s ease;
	}

	.sessions a:hover img,
	.sessions a:focus-visible img {
		border-color: var(--color-link);
	}

	.sessions__title {
		font-weight: 600;
		line-height: 1.3;
	}

	.sessions__speakers {
		font-size: var(--step--1);
		color: var(--color-text-secondary);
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
		.event-card,
		.sessions {
			grid-template-columns: 1fr;
		}
	}
</style>

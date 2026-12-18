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
				<div class="event-card__date" aria-hidden="true">
					<span>May</span>
					<strong>17–19</strong>
					<span>2027</span>
				</div>
				<div>
					<h3>
						<a href={OSS_NA_URL} target="_blank" rel="noopener noreferrer"
							>Open Source Summit North America ↗</a
						>
					</h3>
					<p class="meta">Vancouver, Canada</p>
					<p>
						The community shaped a new DevRel track in an
						<a href={DEVREL_TRACK_DISCUSSION_URL} target="_blank" rel="noopener noreferrer"
							>open discussion ↗</a
						>. Members of the community will be there, as speakers, program committee members, and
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
		display: flex;
		gap: var(--space-l);
		align-items: flex-start;
		padding: var(--space-l);
		border-radius: var(--radius-l);
		border: var(--border-thickness) solid var(--color-background-secondary-2);
		background: var(--color-background-secondary-1);
	}

	.event-card__date {
		flex-shrink: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: var(--space-s) var(--space-m);
		border-radius: var(--radius-m);
		background: var(--color-button-background);
		color: var(--color-button-text);
		text-transform: uppercase;
		font-size: var(--step--1);
		font-weight: 600;
	}

	.event-card__date strong {
		font-size: var(--step-2);
		line-height: 1.1;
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
			flex-direction: column;
		}
	}
</style>

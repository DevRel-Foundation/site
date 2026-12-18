<script lang="ts">
	import GitHubIcon from 'iconoir/icons/github.svg';
	import { MotifConcentricCircles } from '$lib/components/ui/atoms/motifs';
	import { CHARTER_URL, DISCORD_URL, GOVERNANCE_DISCUSSIONS_URL } from '$lib/community';

	const stages = [
		{
			step: '1',
			title: 'Community Touchpoints',
			text: 'Anyone can bring a topic to a biweekly Touchpoint, through a show-and-tell session or an open discussion. This is where every conversation starts.',
			current: true
		},
		{
			step: '2',
			title: 'Interest groups',
			text: 'When a topic keeps coming back and a few people want to go deeper, it can become an interest group that meets and works in the open.',
			current: false
		},
		{
			step: '3',
			title: 'Working groups',
			text: 'When an interest group has a clear scope, objectives, and active contributors, it can become a working group formed under the Technical Charter.',
			current: false
		}
	];

	const previousGroups = [
		{
			name: 'Community Engagement and Support',
			text: 'Documented approaches and frameworks that help organizations build, nurture, and scale developer communities.',
			repo: 'wg-community-engagement-support'
		},
		{
			name: 'Resources',
			text: 'Built open-data tools such as the persona library, tools catalog, and events directory.',
			repo: 'wg-resource-aggregation'
		}
	];
</script>

<svelte:head>
	<title>How we work | About | Developer Relations Foundation</title>
	<meta
		name="description"
		content="How the DevRel Foundation community works: conversations start at Community Touchpoints and can grow into interest groups and working groups."
	/>
</svelte:head>

<div class="motif-section how-page">
	<MotifConcentricCircles />
	<div class="container">
		<h1>How we work</h1>
		<p>
			The DevRel Foundation community works toward one <a href="/about/mission" class="link"
				>mission</a
			>: to elevate the professional practice of developer relations and increase awareness of it as
			a driver of business value. The
			<a href={CHARTER_URL} class="link" target="_blank" rel="noopener noreferrer"
				>Technical Charter ↗</a
			> defines how that work is organized.
		</p>
		<p>
			Today, our work starts at the <a href="/community/touchpoints" class="link"
				>Community Touchpoints</a
			>. Topics raised there can grow, step by step, into longer-term groups.
		</p>

		<h2>From conversation to working group</h2>
		<ol class="stages">
			{#each stages as stage (stage.step)}
				<li class="stage" class:stage--current={stage.current}>
					<span class="stage__step" aria-hidden="true">{stage.step}</span>
					<div>
						<h3>
							{stage.title}
							{#if stage.current}<span class="stage__badge">Where we are now</span>{/if}
						</h3>
						<p>{stage.text}</p>
					</div>
				</li>
			{/each}
		</ol>

		<h2>Start a topic</h2>
		<ul class="list">
			<li class="list-item">
				<a href="/community/touchpoints/submit" class="link">Submit a Touchpoint session</a> to share
				your work or open a discussion.
			</li>
			<li class="list-item">
				Propose a topic in our
				<a href={GOVERNANCE_DISCUSSIONS_URL} class="link" target="_blank" rel="noopener noreferrer"
					>GitHub discussions ↗</a
				>.
			</li>
			<li class="list-item">
				Talk it through with other practitioners on
				<a href={DISCORD_URL} class="link" target="_blank" rel="noopener noreferrer">Discord ↗</a>.
			</li>
		</ul>

		<h2 id="previous-groups">Previous working groups</h2>
		<p>
			These groups were formed in the Foundation's first phase. Their work remains open on GitHub,
			and their topics are welcome back at the Touchpoints.
		</p>
		<div class="u-grid u-grid-2 previous-grid">
			{#each previousGroups as group (group.repo)}
				<div class="previous-card">
					<h3>{group.name}</h3>
					<p>{group.text}</p>
					<a
						href="https://github.com/DevRel-Foundation/{group.repo}"
						target="_blank"
						rel="noopener noreferrer"
					>
						<img src={GitHubIcon} alt="" class="social-icon" />
						{group.repo}
					</a>
				</div>
			{/each}
		</div>
	</div>
</div>

<style>
	.how-page {
		position: relative;
	}

	.container {
		margin-bottom: var(--space-2xl);
	}

	p {
		font-size: var(--step-0);
		margin-bottom: var(--space-s);
	}

	.stages {
		list-style: none;
		padding: 0;
		margin: 0 0 var(--space-l);
		display: grid;
		gap: var(--space-s);
	}

	.stage {
		display: flex;
		gap: var(--space-m);
		align-items: flex-start;
		padding: var(--space-m);
		border-radius: var(--radius-m);
		border: var(--border-thickness) solid var(--color-background-secondary-2);
		background: var(--color-background-secondary-1);
	}

	.stage--current {
		border-color: var(--color-link);
	}

	.stage__step {
		flex-shrink: 0;
		display: grid;
		place-items: center;
		width: 2.5rem;
		height: 2.5rem;
		border-radius: 50%;
		background: var(--color-button-background);
		color: var(--color-button-text);
		font-weight: 700;
	}

	.stage h3 {
		margin: 0 0 var(--space-2xs);
		font-size: var(--step-1);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-xs);
	}

	.stage p {
		margin: 0;
	}

	.stage__badge {
		font-size: var(--step--1);
		font-weight: 600;
		padding: 0.15em 0.6em;
		border-radius: var(--radius-pill);
		border: 1px solid var(--color-link);
		color: var(--color-link);
	}

	.list {
		padding-left: var(--space-m);
		margin-bottom: var(--space-l);
	}

	.list-item {
		margin-bottom: var(--space-2xs);
	}

	.previous-grid {
		gap: var(--space-m);
	}

	.previous-card {
		padding: var(--space-m);
		border-radius: var(--radius-m);
		border: var(--border-thickness) dashed var(--color-background-secondary-2);
	}

	.previous-card h3 {
		margin: 0 0 var(--space-2xs);
		font-size: var(--step-1);
	}

	.previous-card a {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2xs);
		color: var(--color-link);
	}

	.social-icon {
		width: 1.2rem;
		height: 1.2rem;
		filter: var(--icon-filter);
	}
</style>

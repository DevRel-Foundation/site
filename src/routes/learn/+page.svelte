<script lang="ts">
	const sections = [
		{
			title: 'What is developer relations?',
			text: 'A shared definition of developer relations and its four pillars: advocacy, community engagement, education, and technical support.',
			href: '/learn/what-is-devrel',
			label: 'Read the definition →'
		},
		{
			title: 'Research & resources',
			text: 'Research reports and practical resources to support your work in developer relations and developer experience.',
			href: '/learn/resources',
			label: 'Explore resources →'
		},
		{
			title: 'Projects',
			text: 'Open projects created by the community, such as the tools catalog and the persona library. Anyone can pick them up again.',
			href: '/projects',
			label: 'See projects →'
		}
	];
</script>

<svelte:head>
	<title>Learn | Developer Relations Foundation</title>
	<meta
		name="description"
		content="Learn about developer relations: the DevRel Foundation's definition, research and resources, and open projects from the community."
	/>
</svelte:head>

<div class="container learn">
	<h1>Learn</h1>
	<p class="lead">
		Definitions, research, and open resources built by the DevRel community to elevate the
		professional practice of developer relations.
	</p>

	<ul class="learn__grid">
		{#each sections as section (section.href)}
			<li>
				<a href={section.href}>
					<h2>{section.title}</h2>
					<p>{section.text}</p>
					<span class="learn__cta">{section.label}</span>
				</a>
			</li>
		{/each}
	</ul>
</div>

<style>
	.learn {
		margin-bottom: var(--space-2xl);
	}

	.lead {
		max-width: 40rem;
		margin-bottom: var(--space-xl);
		font-size: var(--step-1);
		font-weight: 300;
	}

	.learn__grid {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
		gap: var(--space-m);
	}

	/* Cancel the global .container li + li spacing so all cards line up */
	.learn__grid li {
		margin: 0;
	}

	.learn__grid a {
		display: flex;
		flex-direction: column;
		height: 100%;
		box-sizing: border-box;
		padding: var(--space-m);
		border-radius: var(--radius-m);
		border: var(--border-thickness) solid var(--color-background-secondary-2);
		background: var(--color-background-secondary-1);
		color: var(--color-text);
		text-decoration: none;
		transition: border-color 0.15s ease;
	}

	.learn__grid a:hover,
	.learn__grid a:focus-visible {
		border-color: var(--color-link);
	}

	.learn__grid h2 {
		margin: 0 0 var(--space-xs);
		font-size: var(--step-1);
		line-height: 1.2;
		/* Same title height in every card, even when one wraps to two lines */
		min-height: 2.4em;
	}

	.learn__grid p {
		flex-grow: 1;
		margin: 0 0 var(--space-s);
		font-size: var(--step-0);
		line-height: 1.5;
	}

	.learn__cta {
		color: var(--color-link);
		font-weight: 600;
	}
</style>

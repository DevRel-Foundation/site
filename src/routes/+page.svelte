<script lang="ts">
	import { page } from '$app/state';
	import { browser } from '$app/environment';
	import { onMount } from 'svelte';
	import { identifyWithConsent, trackWithConsent } from '$lib/utils/consent';
	import NetworkIcon from 'iconoir/icons/regular/network-right.svg';
	import PlantIcon from 'iconoir/icons/regular/watering-soil.svg';
	import TreeIcon from 'iconoir/icons/regular/tree.svg';
	import HeroLogo from '$lib/components/ui/atoms/HeroLogo.svelte';
	import TouchpointsBand from '$lib/components/page/touchpoints/TouchpointsBand.svelte';
	import CommunityFaces from '$lib/components/page/community/CommunityFaces.svelte';
	import BlogCard from '$lib/components/ui/molecules/blog/BlogCard.svelte';
	import type { PageData } from './$types';
	import {
		DISCORD_URL,
		GITHUB_ORG_URL,
		GOVERNANCE_DISCUSSIONS_URL,
		LINKEDIN_URL,
		YOUTUBE_URL
	} from '$lib/community';

	let { data }: { data: PageData } = $props();

	let email = $state('');
	let heroTextVisible = $state(false);

	const digestHref = $derived(data.latestDigest ? `/blog/${data.latestDigest.slug}` : '/blog');

	onMount(() => {
		requestAnimationFrame(() => {
			heroTextVisible = true;
		});
	});

	async function handleNewsletterSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (!email || !isValidEmail(email)) {
			alert('Please enter a valid email address');
			return;
		}

		await trackNewsletterSignup(email);
		handleSubscribe(email);
		email = '';
	}

	async function trackNewsletterSignup(emailAddress: string) {
		if (browser) {
			try {
				await identifyWithConsent(emailAddress, {
					email: emailAddress,
					newsletter_signup: true,
					signup_source: 'homepage',
					signup_timestamp: new Date().toISOString()
				});

				await trackWithConsent('newsletter_signup', {
					email: emailAddress,
					source: 'homepage',
					list: 'community'
				});
			} catch (error) {
				console.error('PostHog tracking failed:', error);
			}
		}
	}

	function isValidEmail(value: string): boolean {
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
	}

	function handleSubscribe(address: string) {
		if (!address || !isValidEmail(address)) {
			return;
		}

		const encodedEmail = encodeURIComponent(address.trim());
		const subscribeUrl = `https://lists.dev-rel.org/g/community/join?email=${encodedEmail}`;
		window.open(subscribeUrl, '_blank', 'noopener,noreferrer');
	}

	const contributionPaths = [
		{
			title: 'Show-and-tell sessions',
			text: 'Practitioners demo the workflows, tools, and experiments they use in their DevRel work. Every session is recorded.',
			href: YOUTUBE_URL,
			label: 'Watch on YouTube ↗',
			external: true
		},
		{
			title: 'Open discussions',
			text: 'Topics that start at a Touchpoint continue on GitHub, where anyone can propose ideas, review drafts, and shape next steps.',
			href: GOVERNANCE_DISCUSSIONS_URL,
			label: 'Join the discussions ↗',
			external: true
		},
		{
			title: 'Open resources',
			text: 'Research, guides, and open data that the community builds and maintains together on GitHub.',
			href: GITHUB_ORG_URL,
			label: 'Explore on GitHub ↗',
			external: true
		}
	];
</script>

<svelte:head>
  <title>Developer Relations Foundation</title>
  <meta name="description" content="The DevRel Foundation is dedicated to elevating the professional practice of Developer Relations through open-source resources, community collaboration, and industry standards." />
  
  <meta name="keywords" content="DevRel Foundation, Developer Relations, Developer Advocacy, Community Building, Open Source, Professional Development, DevRel Tools, DevRel Best Practices" />
  <meta name="author" content="DevRel Foundation" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href={page.url.href} />
  
  <meta property="og:type" content="website" />
  <meta property="og:url" content={page.url.href} />
  <meta property="og:title" content="Developer Relations Foundation" />
  <meta property="og:description" content="The DevRel Foundation is dedicated to elevating the professional practice of Developer Relations through open-source resources, community collaboration, and industry standards." />
  <meta property="og:image" content="{page.url.origin}/images/devrel-foundation-logo.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:site_name" content="DevRel Foundation" />
  
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content={page.url.href} />
  <meta name="twitter:title" content="The Developer Relations Foundation" />
  <meta name="twitter:description" content="The DevRel Foundation is dedicated to elevating the professional practice of Developer Relations through open-source resources, community collaboration, and industry standards." />
  <meta name="twitter:image" content="{page.url.origin}/images/devrel-foundation-logo.png" />
  
  <script type="application/ld+json">
    {JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "DevRel Foundation",
      "description": "The DevRel Foundation is dedicated to elevating the professional practice of Developer Relations through open-source resources, community collaboration, and industry standards.",
      "url": page.url.href,
      "logo": `${page.url.origin}/images/devrel-foundation-logo.png`,
      "foundingDate": "2024",
      "sameAs": [
        "https://github.com/devrel-foundation",
        "https://discord.gg/G7CSTKZcuT"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "general inquiry",
        "email": "info@dev-rel.org"
      }
    })}
  </script>
</svelte:head>

<div class="homepage">
	<section class="layout-section hero">
		<div class="hero-title-area">
			<div class="hero-title" class:is-visible={heroTextVisible}>
				<h1>
					<span class="devrel">DEVREL</span>
					<span class="foundation">Foundation</span>
				</h1>
				<p class="subtitle">
					Fostering growth, community, and best practices in Developer Relations.
				</p>
				<div class="hero-actions">
					<a class="hero-primary" href="/community/touchpoints">Join a Community Touchpoint</a>
					<a class="hero-secondary" href={digestHref}>Read the Community Digest</a>
				</div>
			</div>
			<div class="hero-logo-wrap" aria-label="DevRel Foundation Logo" role="img">
				<HeroLogo />
			</div>
		</div>
	</section>

	<section class="layout-section u-grid u-grid-3 content-boxes">
		<div class="content-box">
			<img src={PlantIcon} alt="" />
			<h3 class="content-box-heading">Our mission</h3>
			<p>
				To elevate the professional practice of developer relations and increase awareness of it as a driver of business value.
			</p>
			<a class="content-button" href="/about/mission">Learn</a>
		</div>

		<div class="content-box">
			<img src={TreeIcon} alt="" />
			<h3 class="content-box-heading">How we work</h3>
			<p>
				Conversations start at our Community Touchpoints. Topics that gain momentum grow into interest groups and, over time, working groups.
			</p>
			<a class="content-button" href="/about/working-groups">See how</a>
		</div>

		<div class="content-box">
			<img src={NetworkIcon} alt="" />
			<h3 class="content-box-heading">Join us</h3>
			<p>
				Partner with us on <a href="https://discord.gg/G7CSTKZcuT">Discord</a> and <a href="https://github.com/DevRel-Foundation">GitHub</a> to share your voice and collaborate with peers.
			</p>
			<a class="content-button" href="/join">Get involved</a>
		</div>
	</section>

	<TouchpointsBand />

	{#if data.latestPosts.length}
		<section class="layout-section home-section" aria-labelledby="latest-heading">
			<div class="home-section__header">
				<div>
					<p class="home-section__eyebrow">From the blog</p>
					<h2 id="latest-heading">Latest updates</h2>
				</div>
				<a class="home-section__more" href="/blog">All posts →</a>
			</div>
			<div class="u-grid u-grid-3 latest-grid">
				{#each data.latestPosts as post (post.slug)}
					<BlogCard {post} href="/blog/{post.slug}" />
				{/each}
			</div>
		</section>
	{/if}

	<section class="layout-section home-section" aria-labelledby="contributing-heading">
		<p class="home-section__eyebrow">Community in action</p>
		<h2 id="contributing-heading">What the community is working on</h2>
		<p class="home-section__lead">
			Every contribution moves the mission forward, from a five-minute demo to a long-running open resource.
		</p>
		<ul class="u-grid u-grid-3 contribution-grid">
			{#each contributionPaths as path (path.title)}
				<li class="contribution-card">
					<h3>{path.title}</h3>
					<p>{path.text}</p>
					<a
						href={path.href}
						target={path.external ? '_blank' : undefined}
						rel={path.external ? 'noopener noreferrer' : undefined}>{path.label}</a
					>
				</li>
			{/each}
		</ul>
	</section>

	<div class="layout-section">
		<CommunityFaces />
	</div>

	<section class="layout-section loop-band" aria-labelledby="loop-heading">
		<div class="loop-band__inner">
			<div class="loop-band__text">
				<p class="home-section__eyebrow">Stay in the loop</p>
				<h2 id="loop-heading">Never miss a Touchpoint</h2>
				<p>
					Join the mailing list for session invitations and announcements. Every month, the
					<a href={digestHref}>Community Digest</a> sums up what happened and who made it happen.
				</p>
				<form class="newsletter-form" onsubmit={handleNewsletterSubmit}>
					<input
						type="email"
						bind:value={email}
						placeholder="Enter your email address"
						aria-label="Email address"
						required
					/>
					<button type="submit">Subscribe</button>
				</form>
			</div>
			<ul class="loop-band__channels" aria-label="Follow the DevRel Foundation">
				<li>
					<a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"
						><strong>Community Digest</strong><span>Monthly on LinkedIn ↗</span></a
					>
				</li>
				<li>
					<a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer"
						><strong>YouTube</strong><span>Session recordings ↗</span></a
					>
				</li>
				<li>
					<a href={DISCORD_URL} target="_blank" rel="noopener noreferrer"
						><strong>Discord</strong><span>Chat with the community ↗</span></a
					>
				</li>
				<li>
					<a href={GOVERNANCE_DISCUSSIONS_URL} target="_blank" rel="noopener noreferrer"
						><strong>GitHub</strong><span>Discussions and proposals ↗</span></a
					>
				</li>
			</ul>
		</div>
	</section>
</div>

<style>
	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-s);
		margin-top: var(--space-m);
	}

	.hero-primary,
	.hero-secondary {
		padding: var(--space-xs) var(--space-l);
		border-radius: var(--radius-pill);
		font-weight: 600;
		line-height: 1.2;
		text-decoration: none;
	}

	.hero-primary {
		background: var(--color-button-background);
		color: var(--color-button-text);
	}

	.hero-secondary {
		border: 1px solid var(--color-link);
		color: var(--color-link);
	}

	a.content-button {
		display: inline-block;
		text-decoration: none;
	}

	.home-section {
		margin-bottom: var(--space-2xl);
	}

	.home-section__header {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: var(--space-s);
		margin-bottom: var(--space-m);
	}

	.home-section__eyebrow {
		margin: 0;
		font-size: var(--step--1);
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--color-link);
	}

	.home-section h2 {
		margin: var(--space-2xs) 0 var(--space-s);
		font-size: var(--step-3);
		color: var(--color-text);
	}

	.home-section__header h2 {
		margin-bottom: 0;
	}

	.home-section__lead {
		margin: 0 0 var(--space-m);
		font-size: var(--step-0);
		color: var(--color-text);
	}

	.home-section__more {
		color: var(--color-link);
		font-weight: 600;
		white-space: nowrap;
	}

	.latest-grid,
	.contribution-grid {
		gap: var(--space-l);
	}

	.contribution-grid {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.contribution-card {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
		padding: var(--space-m);
		border-radius: var(--radius-m);
		border: var(--border-thickness) solid var(--color-background-secondary-2);
		background-color: var(--color-background-secondary-1);
	}

	.contribution-card h3 {
		margin: 0;
		font-size: var(--step-1);
		color: var(--color-text);
	}

	.contribution-card p {
		margin: 0;
		flex-grow: 1;
		font-size: var(--step-0);
		color: var(--color-text);
	}


	.loop-band {
		margin-bottom: var(--space-2xl);
	}

	.loop-band__inner {
		display: grid;
		grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
		gap: var(--space-l);
		align-items: center;
		padding: var(--space-l);
		border-radius: var(--radius-l);
		border: var(--border-thickness) solid var(--color-accent-green);
		background: var(--color-background-secondary-1);
	}

	.loop-band h2 {
		margin: var(--space-2xs) 0 var(--space-s);
		font-size: var(--step-3);
		color: var(--color-text);
	}

	.loop-band__text p:not(.home-section__eyebrow) {
		margin: 0 0 var(--space-m);
		font-size: var(--step-0);
		line-height: 1.6;
		color: var(--color-text);
	}

	.loop-band__text a {
		color: var(--color-link);
	}

	.loop-band__channels {
		list-style: none;
		margin: 0;
		padding: 0;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-s);
	}

	.loop-band__channels a {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		height: 100%;
		box-sizing: border-box;
		padding: var(--space-s);
		border-radius: var(--radius-m);
		border: var(--border-thickness) solid var(--color-background-secondary-2);
		background: var(--color-background);
		color: var(--color-text);
		text-decoration: none;
		transition: border-color var(--transition-fast, 0.15s);
	}

	.loop-band__channels a:hover,
	.loop-band__channels a:focus-visible {
		border-color: var(--color-link);
	}

	.loop-band__channels span {
		font-size: var(--step--1);
		color: var(--color-text-secondary);
	}

	@media (max-width: 800px) {
		.loop-band__inner {
			grid-template-columns: 1fr;
			padding: var(--space-m);
		}
	}

	.contribution-card a {
		color: var(--color-link);
		font-weight: 600;
	}

	.homepage {
		position: relative;
		box-sizing: border-box;
	}

	.homepage::before {
		content: '';
		position: absolute;
		top: 0;
		left: 50%;
		transform: translateX(-50%);
		width: 100vw;
		height: 100%;
		background-image: radial-gradient(
			circle,
			var(--pattern-color) 0.8px,
			transparent 0.8px
		);
		background-size: var(--space-m) var(--space-m);
		z-index: -1;
	}

	.hero {
		padding-block: var(--space-m);
		margin-bottom: var(--space-xl);
	}
	
	.hero-title-area {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		justify-content: center;
		background-color: var(--color-background);
		gap: var(--space-l);
	}

	.hero-title {
		align-self: flex-start;
		text-align: left;
		flex: 1;
		--hero-text-duration: 0.65s;
	}

	.hero-title h1,
	.hero-title .subtitle {
		opacity: 0;
		transform: translateY(0.4rem);
		transition:
			opacity var(--hero-text-duration) ease-out,
			transform var(--hero-text-duration) ease-out;
	}

	.hero-title.is-visible h1 {
		opacity: 1;
		transform: translateY(0);
		transition-delay: 0.05s;
	}

	.hero-title.is-visible .subtitle {
		opacity: 1;
		transform: translateY(0);
		transition-delay: 0.2s;
	}

	.hero h1 {
		font-size: var(--step-4);
		color: var(--color-text);
		margin: 0;
		display: flex;
		flex-direction: column;
		margin-bottom: var(--space-m);
	}

	.devrel {
		line-height: 1;
	}

	.foundation {
		font-weight: 200;
		line-height: 1;
	}

	.hero-logo-wrap {
		flex-shrink: 0;
		width: min(40vw, 200px);
	}

	.hero .subtitle {
		font-size: var(--step-1);
		font-weight: 200;
		color: var(--color-text);
	}

	.content-boxes {
		margin-bottom: var(--space-3xl);
	}


	.content-box {
		background-color: var(--color-background-secondary-1);
		padding: var(--space-m);
		border-radius: var(--radius-m);
		border: var(--border-thickness) solid var(--color-background-secondary-2);
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		text-align: left;
		min-height: 300px;
	}

	.content-box img {
		width: 3rem;
		height: 3rem;
		filter: var(--icon-filter);
		margin-bottom: var(--space-s);
	}

	.content-box-heading {
		font-size: var(--step-3);
		line-height: 1;
		color: var(--color-text);
		margin-bottom: var(--space-s);
		margin-top: 0;
	}

	.content-box p {
		color: var(--color-text);
		font-size: var(--step-0);
		flex-grow: 1;
		margin-bottom: var(--space-s);
	}

	.content-button {
		margin-top: auto;
		padding: var(--space-xs) var(--space-l);
		background-color: var(--color-button-background);
		color: var(--color-button-text);
		border: none;
		border-radius: var(--radius-pill);
		cursor: pointer;
		font-weight: 500;
		line-height: 1;
	}

	.content-button:hover {
		background-color: color-mix(in srgb, var(--color-button-background) 80%, white 20%);
		color: var(--color-button-text);
	}


	.newsletter-content {
		text-align: left;
	}

	.newsletter-content h2 {
		color: var(--color-text);
		margin-top: 0;
		margin-bottom: var(--space-xs);
		font-size: var(--step-3);
	}

	.newsletter-content p {
		color: var(--color-text);
		margin-bottom: var(--space-s);
		font-size: var(--step-0);
	}

	.newsletter-form {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
	}

	.newsletter-form input {
		width: 100%;
		padding: var(--space-xs) var(--space-m);
		border: var(--border-thickness) solid var(--color-background-secondary-2);
		border-radius: var(--radius-pill);
		background-color: var(--color-background);
		color: var(--color-text);
		box-sizing: border-box;
	}

	.newsletter-form input::placeholder {
		color: var(--color-text-secondary);
		opacity: 1;
	}

	.newsletter-form button {
		padding: var(--space-xs) var(--space-m);
		background-color: var(--color-link);
		color: var(--color-background-secondary-1);
		border: none;
		border-radius: var(--radius-pill);
		cursor: pointer;
	}

	@media (min-width: 769px) {
		.hero {
			padding-block: var(--space-l);
		}

		.hero-title-area {
			flex-direction: row;
			align-items: center;
			gap: var(--space-m);
		}

		.hero-title {
			padding-top: var(--space-2xl);
		}

		.hero-logo-wrap {
			width: calc(40% - var(--space-l));
		}

		.hero h1 {
			font-size: calc(var(--step-5) * 1.2);
		}

		.newsletter-form {
			flex-direction: row;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hero-title h1,
		.hero-title .subtitle {
			opacity: 1;
			transform: none;
			transition: none;
		}
	}
</style>

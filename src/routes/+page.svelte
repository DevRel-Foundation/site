<script lang="ts">
	import { browser } from '$app/environment';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { identifyWithConsent, trackWithConsent } from '$lib/utils/consent';
	import TouchpointsBand from '$lib/components/page/touchpoints/TouchpointsBand.svelte';
	import CommunityFaces from '$lib/components/page/community/CommunityFaces.svelte';
	import HeroLogo from '$lib/components/ui/atoms/HeroLogo.svelte';
	import {
		DISCORD_URL,
		GOVERNANCE_DISCUSSIONS_URL,
		LINKEDIN_URL,
		YOUTUBE_URL
	} from '$lib/community';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let email = $state('');
	let heroTextVisible = $state(false);

	const digestHref = $derived(data.latestDigest ? `/blog/${data.latestDigest.slug}` : '/blog');

	onMount(() => {
		requestAnimationFrame(() => {
			heroTextVisible = true;
		});
	});

	function formatDate(value: string): string {
		return new Date(value).toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}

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
					<a class="btn-primary" href="/community/touchpoints">Join a Community Touchpoint</a>
					<a class="btn-secondary" href="/join">Get involved</a>
				</div>
			</div>
			<div class="hero-logo-wrap" aria-label="DevRel Foundation Logo" role="img">
				<HeroLogo />
			</div>
		</div>
	</section>

	<div class="layout-section">
		<CommunityFaces />
	</div>

	<TouchpointsBand />

	<section class="layout-section latest" aria-labelledby="latest-heading">
		<div class="latest__header">
			<div>
				<p class="eyebrow">From the blog</p>
				<h2 id="latest-heading">What's happening in the community</h2>
			</div>
			<a class="latest__more" href="/blog">All posts →</a>
		</div>

		<div class="latest__grid">
			{#if data.latestDigest}
				<a class="digest" href={digestHref}>
					{#if data.latestDigest.image}
						<img src={data.latestDigest.image} alt="" loading="lazy" />
					{/if}
					<div class="digest__body">
						<p class="digest__tag">Community Digest</p>
						<h3>{data.latestDigest.title}</h3>
						<p>{data.latestDigest.excerpt}</p>
					</div>
				</a>
			{/if}

			<ul class="post-list">
				{#each data.otherPosts as post (post.slug)}
					<li>
						<a href="/blog/{post.slug}">
							<time datetime={post.date}>{formatDate(post.date)}</time>
							<span>{post.title}</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<section class="layout-section loop-band" aria-labelledby="loop-heading">
		<div class="loop-band__inner">
			<div class="loop-band__text">
				<p class="eyebrow">Stay in the loop</p>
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
		background-image: radial-gradient(circle, var(--pattern-color) 0.8px, transparent 0.8px);
		background-size: var(--space-m) var(--space-m);
		z-index: -1;
	}

	/* Hero (unchanged from the original design) */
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

	.hero-title .hero-actions {
		opacity: 0;
		transform: translateY(0.4rem);
		transition:
			opacity var(--hero-text-duration) ease-out,
			transform var(--hero-text-duration) ease-out;
	}

	.hero-title.is-visible .hero-actions {
		opacity: 1;
		transform: translateY(0);
		transition-delay: 0.35s;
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

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-s);
		margin-top: var(--space-l);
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

	/* Shared headings */
	.eyebrow {
		margin: 0;
		font-size: var(--step--1);
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--color-link);
	}

	.latest h2,
	.loop-band h2 {
		margin: var(--space-2xs) 0 var(--space-s);
		font-size: var(--step-3);
		color: var(--color-text);
	}

	/* Latest from the blog */
	.latest {
		margin-bottom: var(--space-2xl);
	}

	.latest__header {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: var(--space-s);
		margin-bottom: var(--space-m);
	}

	.latest__header h2 {
		margin-bottom: 0;
	}

	.latest__more {
		color: var(--color-link);
		font-weight: 600;
		white-space: nowrap;
	}

	.latest__grid {
		display: grid;
		grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
		gap: var(--space-l);
		align-items: start;
	}

	.digest {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		overflow: hidden;
		border-radius: var(--radius-l);
		border: var(--border-thickness) solid var(--color-background-secondary-2);
		background: var(--color-background-secondary-1);
		color: var(--color-text);
		text-decoration: none;
		transition: border-color 0.15s ease;
	}

	.digest:hover,
	.digest:focus-visible {
		border-color: var(--color-link);
	}

	.digest img {
		width: 100%;
		height: 100%;
		min-height: 14rem;
		object-fit: cover;
	}

	.digest__body {
		padding: var(--space-m);
	}

	.digest__tag {
		margin: 0 0 var(--space-2xs);
		font-size: var(--step--1);
		font-weight: 700;
		color: var(--color-link);
	}

	.digest h3 {
		margin: 0 0 var(--space-xs);
		font-size: var(--step-2);
		line-height: 1.15;
	}

	.digest__body p:last-child {
		margin: 0;
		font-size: var(--step--1);
		line-height: 1.5;
		display: -webkit-box;
		-webkit-line-clamp: 5;
		line-clamp: 5;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.post-list {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.post-list li + li {
		border-top: var(--border-thickness) solid var(--color-background-secondary-2);
	}

	.post-list a {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
		padding-block: var(--space-s);
		color: var(--color-text);
		text-decoration: none;
	}

	.post-list a:hover span {
		color: var(--color-link);
	}

	.post-list time {
		font-size: var(--step--1);
		color: var(--color-text-secondary);
	}

	.post-list span {
		font-size: var(--step-0);
		font-weight: 600;
		line-height: 1.35;
	}

	/* Stay in the loop */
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

	.loop-band__text p:not(.eyebrow) {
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
		transition: border-color 0.15s ease;
	}

	.loop-band__channels a:hover,
	.loop-band__channels a:focus-visible {
		border-color: var(--color-link);
	}

	.loop-band__channels span {
		font-size: var(--step--1);
		color: var(--color-text-secondary);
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

	@media (max-width: 900px) {
		.latest__grid,
		.loop-band__inner {
			grid-template-columns: 1fr;
		}

		.loop-band__inner {
			padding: var(--space-m);
		}
	}

	@media (max-width: 600px) {
		.digest {
			grid-template-columns: 1fr;
		}

		.digest img {
			min-height: 10rem;
			max-height: 12rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hero-title h1,
		.hero-title .subtitle,
		.hero-title .hero-actions {
			opacity: 1;
			transform: none;
			transition: none;
		}
	}
</style>

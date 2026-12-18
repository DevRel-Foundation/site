<script lang="ts">
	/**
	 * Official "The Linux Foundation Projects" white logo for dark backgrounds.
	 * Place the file from the LF brand team at static/images/brand/lf-projects-white.svg.
	 * Until it exists, a plain text label is shown instead.
	 */
	const LOGO_SRC = '/images/brand/lf-projects-white.svg';

	let logoFailed = $state(false);
</script>

<div class="lf-banner">
	<div class="layout-section lf-banner__inner">
		<a
			href="https://www.linuxfoundation.org/projects"
			target="_blank"
			rel="noopener noreferrer"
			aria-label="The Linux Foundation Projects"
		>
			{#if !logoFailed}
				<img src={LOGO_SRC} alt="" height="14" width="257" onerror={() => (logoFailed = true)} />
			{:else}
				<span class="lf-banner__text">A Linux Foundation project</span>
			{/if}
		</a>
	</div>
</div>

<style>
	.lf-banner {
		background: #222222;
		color: #ffffff;
	}

	.lf-banner__inner {
		display: flex;
		align-items: center;
		justify-content: flex-start;
		height: var(--lf-banner-height, 2.25rem);
		box-sizing: border-box;
	}

	.lf-banner a {
		display: inline-flex;
		align-items: center;
		color: inherit;
		text-decoration: none;
	}

	.lf-banner img {
		display: block;
		height: 14px;
		width: auto;
	}

	.lf-banner__text {
		font-size: var(--step--1);
		letter-spacing: 0.04em;
		text-transform: uppercase;
		line-height: 1;
	}

	.lf-banner a:hover .lf-banner__text,
	.lf-banner a:focus-visible .lf-banner__text {
		text-decoration: underline;
	}
</style>

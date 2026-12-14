<script lang="ts">
	import { TOUCHPOINT_HOSTS } from '$lib/touchpoint-hosts';

	let failedImages = $state<Record<string, boolean>>({});

	function initials(name: string): string {
		return name
			.split(/\s+/)
			.filter(Boolean)
			.slice(0, 2)
			.map((part) => part[0]?.toUpperCase())
			.join('');
	}
</script>

<div class="hosts">
	<h3>Community members who have hosted Touchpoint sessions in the past</h3>
	<ul class="hosts__list">
		{#each TOUCHPOINT_HOSTS as host (host.url)}
			<li>
				<a class="hosts__person" href={host.url} target="_blank" rel="noopener noreferrer">
					{#if host.image && !failedImages[host.image]}
						<img
							class="hosts__photo"
							src={host.image}
							alt=""
							width="40"
							height="40"
							referrerpolicy="no-referrer"
							onerror={() => (failedImages[host.image!] = true)}
						/>
					{:else}
						<span class="hosts__photo hosts__photo--initials" aria-hidden="true">
							{initials(host.name)}
						</span>
					{/if}
					<span>{host.name}</span>
				</a>
			</li>
		{/each}
	</ul>
</div>

<style>
	.hosts {
		margin-top: var(--space-m);
	}

	.hosts h3 {
		margin: 0 0 var(--space-s);
		font-size: var(--step-0);
		color: var(--color-text);
	}

	.hosts__list {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
		gap: var(--space-xs);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.hosts__list li {
		display: flex;
		margin: 0;
		padding: 0;
	}

	.hosts__person {
		display: flex;
		flex: 1;
		box-sizing: border-box;
		align-items: center;
		gap: var(--space-2xs);
		padding: var(--space-3xs) var(--space-s) var(--space-3xs) var(--space-3xs);
		border: 1px solid var(--color-background-secondary-2);
		border-radius: var(--radius-pill);
		background: var(--color-background);
		color: var(--color-text);
		font-size: var(--step--1);
		font-weight: 600;
		text-decoration: none;
	}

	.hosts__person:hover,
	.hosts__person:focus-visible {
		border-color: var(--color-link);
	}

	.hosts__photo {
		width: 2.5rem;
		height: 2.5rem;
		flex: none;
		border-radius: var(--radius-circle);
		object-fit: cover;
		background: var(--color-background-secondary-1);
	}

	.hosts__photo--initials {
		display: grid;
		place-items: center;
		font-size: var(--step--1);
		font-weight: 700;
		color: var(--color-link);
	}
</style>

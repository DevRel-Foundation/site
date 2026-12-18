import { TOUCHPOINT_HOSTS } from '$lib/touchpoint-hosts';
import { TOUCHPOINT_SPEAKERS } from '$lib/touchpoint-speakers';

export interface CommunityMember {
	name: string;
	image: string;
	url: string;
	roles: string[];
}

/**
 * Community members credited for contributions on GitHub and in the Community Digest.
 * Add new people here when they appear in a Digest spotlight.
 */
const CONTRIBUTORS: { name: string; github: string }[] = [
	{ name: 'Jona Azizaj', github: 'jonatoni' },
	{ name: 'Ponchotitlán', github: 'ponchotitlan' },
	{ name: 'Richard', github: 'richardlinq' },
	{ name: 'Wesley Faulkner', github: 'wesley83' },
	{ name: 'Kate Astrid', github: 'KateAstrid' },
	{ name: 'Raul Jimenez Ortega', github: 'hhkaos' },
	{ name: 'Roberto Reyes', github: 'Axolodev' }
];

function githubAvatar(handle: string): string {
	return `https://avatars.githubusercontent.com/${handle}?s=160`;
}

function buildMembers(): CommunityMember[] {
	const members = new Map<string, CommunityMember>();

	function add(name: string, image: string | undefined, url: string, role: string) {
		const existing = members.get(name);
		if (existing) {
			if (!existing.roles.includes(role)) existing.roles.push(role);
			return;
		}
		if (!image) return;
		members.set(name, { name, image, url, roles: [role] });
	}

	for (const host of TOUCHPOINT_HOSTS) {
		add(host.name, host.image, host.url, 'Touchpoint host');
	}

	for (const speaker of TOUCHPOINT_SPEAKERS) {
		add(speaker.name, speaker.image, '/community/touchpoints#community-spotlight', 'Speaker');
	}

	for (const contributor of CONTRIBUTORS) {
		add(
			contributor.name,
			githubAvatar(contributor.github),
			`https://github.com/${contributor.github}`,
			'Contributor'
		);
	}

	return [...members.values()];
}

export const COMMUNITY_MEMBERS: CommunityMember[] = buildMembers();

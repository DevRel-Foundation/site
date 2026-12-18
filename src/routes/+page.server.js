import { getBlogPosts } from '$lib/server/blog.js';

export async function load() {
	const posts = (await getBlogPosts()).sort((a, b) => new Date(b.date) - new Date(a.date));
	const latestDigest = posts.find((post) => post.tags?.includes('newsletter')) ?? null;
	const otherPosts = posts.filter((post) => post.slug !== latestDigest?.slug).slice(0, 3);

	return {
		latestDigest,
		otherPosts
	};
}

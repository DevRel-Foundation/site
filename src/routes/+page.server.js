import { getBlogPosts } from '$lib/server/blog.js';

export async function load() {
	const posts = (await getBlogPosts()).sort((a, b) => new Date(b.date) - new Date(a.date));
	const latestDigest = posts.find((post) => post.tags?.includes('newsletter')) ?? null;

	return {
		latestPosts: posts.slice(0, 3),
		latestDigest
	};
}

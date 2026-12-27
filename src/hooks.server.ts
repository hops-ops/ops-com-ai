import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	if (event.url.hostname === 'www.ops.com.ai') {
		const redirectTo = new URL(event.url);
		redirectTo.hostname = 'ops.com.ai';
		return Response.redirect(redirectTo, 301);
	}

	return resolve(event);
};

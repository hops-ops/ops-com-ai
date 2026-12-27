export const SITE_URL = 'https://ops.com.ai';
export const CANONICAL_URL = 'https://ops.com.ai/';
export const HOPS_URL = 'https://hops.ops.com.ai';
export const GITHUB_URL = 'https://github.com/hops-ops';
export const UNBOUNDED_URL = 'https://unbounded.tech';

export const TITLE = 'ops.com.ai — Own Your Cloud. Declarative Platform & Ops.';
export const DESCRIPTION =
	'ops.com.ai builds open-source control-plane infrastructure for CTOs and founders who want developer velocity and cloud ownership. Flagship project: Hops.';

export const OG_TITLE = 'ops.com.ai — Own Your Cloud';
export const OG_DESCRIPTION =
	'Open-source control-plane infrastructure for teams that want developer velocity, cloud ownership, and deterministic APIs. Home of Hops.';

export const jsonLd = {
	'@context': 'https://schema.org',
	'@graph': [
		{
			'@type': 'Organization',
			'@id': `${SITE_URL}/#organization`,
			name: 'ops.com.ai',
			url: SITE_URL,
			sameAs: [GITHUB_URL],
			founder: {
				'@type': 'Person',
				name: 'Patrick Lee Scott'
			}
		},
		{
			'@type': ['SoftwareApplication', 'SoftwareSourceCode'],
			'@id': `${HOPS_URL}/#software`,
			name: 'Hops',
			url: HOPS_URL,
			codeRepository: GITHUB_URL,
			applicationCategory: 'DeveloperApplication',
			operatingSystem: 'Kubernetes',
			description:
				'Enterprise-grade, composable Crossplane platform for AWS and Kubernetes operations teams.',
			publisher: { '@id': `${SITE_URL}/#organization` },
			isPartOf: { '@id': `${SITE_URL}/#organization` }
		}
	]
};

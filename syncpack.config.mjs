/** @type {import('syncpack').RcFile} */
export default {
	versionGroups: [
		{
			label: 'Internal @wordpress/* workspace packages: ignore (workspaces are the source of truth).',
			dependencies: [ '@wordpress/**' ],
			packages: [ '**' ],
			isIgnored: true,
		},
		{
			label: 'peerDependencies use intentionally wide ranges; only enforce that the ranges are mutually satisfiable.',
			dependencyTypes: [ 'peer' ],
			policy: 'sameRange',
		},
		{
			label: 'All dependencies must use the same version across the repo.',
			dependencies: [ '**' ],
			packages: [ '**' ],
		},
	],
	semverGroups: [
		{
			label: 'TypeScript stays pinned at the root — `bin/packages/validate-typescript-version.js` requires an exact match between the root-declared and installed version.',
			dependencies: [ 'typescript' ],
			packages: [ 'gutenberg' ],
			dependencyTypes: [ 'dev' ],
			range: '',
		},
		{
			label: 'All other dependencies must use caret ranges.',
			packages: [ '**' ],
			dependencyTypes: [ 'prod', 'dev' ],
			range: '^',
		},
	],
};

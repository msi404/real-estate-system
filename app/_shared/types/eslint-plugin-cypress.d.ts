declare module 'eslint-plugin-cypress' {
	import { Linter } from 'eslint'

	const plugin: {
		configs: {
			recommended: Linter.FlatConfig
			'recommended-legacy': Linter.Config
		}
	}

	export = plugin
}

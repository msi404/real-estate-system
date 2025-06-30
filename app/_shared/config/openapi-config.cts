/** @type {import('@rtk-query/codegen-openapi').ConfigFile} */
const config = {
	schemaFile: 'http://62.201.203.104:81/openapi/public.json',
	apiFile: '../lib/features/apiSlice.ts',
	apiImport: 'api',
	outputFile: '../api/appApi.ts',
	exportName: 'appApi',
	hooks: { queries: true, lazyQueries: true, mutations: true }
}

module.exports = config

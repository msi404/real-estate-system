import * as Sentry from '@sentry/nextjs'

Sentry.init({
	dsn: 'https://a780d9ed1715d1fbc966d1e1e0f8ff53@o4509412085923840.ingest.de.sentry.io/4509722211975248',
	tracesSampleRate: 1,
	debug: false
})

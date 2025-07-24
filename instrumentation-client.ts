import * as Sentry from '@sentry/nextjs'
Sentry.init({
	dsn: 'https://a780d9ed1715d1fbc966d1e1e0f8ff53@o4509412085923840.ingest.de.sentry.io/4509722211975248',
	integrations: [
		Sentry.replayIntegration({ blockAllMedia: false, maskAllText: false })
	],
	tracesSampleRate: 1,
	replaysSessionSampleRate: 0.1,
	replaysOnErrorSampleRate: 1.0,
	debug: false
})

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart

import { withSentryConfig } from '@sentry/nextjs'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	distDir: '.build'
}

export default withSentryConfig(nextConfig, {
	org: 'merced-44',
	project: 'topsecert',
	silent: !process.env.CI,
	widenClientFileUpload: true,
	tunnelRoute: '/monitoring',
	disableLogger: true,
	automaticVercelMonitors: true
})

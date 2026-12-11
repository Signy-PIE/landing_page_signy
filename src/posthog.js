import posthog from 'posthog-js'

// Leave missing tokens unset and leave the client uninitialized rather than passing an empty or placeholder key.
const posthogToken = import.meta.env.VITE_POSTHOG_PROJECT_TOKEN?.trim()

if (posthogToken) {
  posthog.init(posthogToken, {
    api_host: import.meta.env.VITE_POSTHOG_HOST,
    defaults: '2026-08-30',
    // Only posthog.logger lines are exported; console output is not captured (captureConsoleLogs stays off).
    logs: {
      serviceName: 'signy-landing-page',
      environment: import.meta.env.MODE,
    },
  })
} else if (import.meta.env.DEV) {
  console.error(
    'VITE_POSTHOG_PROJECT_TOKEN variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once VITE_POSTHOG_PROJECT_TOKEN is configured',
  )
}

// Vue swallows errors thrown in components, so route them to PostHog through its global errorHandler.
// Shared by both entry points (index.html and mentions-legales.html).
export function installErrorTracking(app) {
  app.config.errorHandler = (err, _instance, info) => {
    if (posthogToken) {
      posthog.captureException(err, { vue_error_info: info })
    }
    // A custom errorHandler replaces Vue's default logging, so keep the error visible in the console.
    console.error(err)
  }
}

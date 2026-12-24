// This file configures the initialization of Sentry on the client.
// The config you add here will be used whenever a users loads a page in their browser.
// Replaces sentry.client.config.ts, which Turbopack builds (the Next 16 default) ignore.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://e242df75bccfce690bca65196f6de22b@o1178425.ingest.us.sentry.io/4508956875948032",

  // Sample 10% of traces: 1 (every request) is meant for setup, not production.
  tracesSampleRate: 0.1,

  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;

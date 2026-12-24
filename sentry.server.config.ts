// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://e242df75bccfce690bca65196f6de22b@o1178425.ingest.us.sentry.io/4508956875948032",

  // Sample 10% of traces: 1 (every request) is meant for setup, not production.
  tracesSampleRate: 0.1,

  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,
});

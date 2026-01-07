import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "@/assets/main.pcss";
import * as Sentry from "@sentry/vue";

const app = createApp(App);
app.use(router).mount("#app");

Sentry.init({
  app,
  dsn: "https://1dc17f58864506b898614ffaaa91aa73@o4510667719049216.ingest.de.sentry.io/4510667725602896",
  release: __SENTRY_RELEASE__,
  integrations: [Sentry.browserTracingIntegration({ router })],
  tracesSampleRate: 1.0,
  tracePropagationTargets: ["localhost", /^\//],
  enableLogs: true,
});

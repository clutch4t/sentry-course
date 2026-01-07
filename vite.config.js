import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import vitePluginSentry from "vite-plugin-sentry";
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env.local") });

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  const viteSentryConfig = {
    authToken: env.SENTRY_AUTH_TOKEN,
    org: "sentry-course",
    project: "sentry-course",
    release: `${env.npm_package_name}@${env.npm_package_version}`,
    setCommits: { auto: true },
    sourceMaps: {
      include: ["./dist/assets"],
      ignore: ["node_modules"],
      urlPrefix: "~/assets",
    },
  };

  return {
    server: {
      port: 3000,
      host: true,
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    plugins: [vue(), vitePluginSentry(viteSentryConfig)],
    build: {
      sourcemap: "hidden",
    },
    define: {
      __SENTRY_RELEASE__: `"${process.env.npm_package_name}@${process.env.npm_package_version}"`,
    },
  };
});

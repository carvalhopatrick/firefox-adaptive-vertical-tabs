import { defineConfig } from "wxt";

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ["@wxt-dev/module-react"],
  imports: false,
  srcDir: "src",
  manifest: {
    name: "Adaptive Vertical Tabs",
    description:
      "Automatically collapse or switch vertical/horizontal tabs when your window narrows",
    permissions: ["browserSettings", "storage"],
    homepage_url:
      "https://github.com/carvalhopatrick/firefox-adaptive-vertical-tabs",
    browser_specific_settings: {
      gecko: {
        id: "{594e533c-bd7d-4192-9803-8d1ff7639354}",
        strict_min_version: "142.0",
        data_collection_permissions: {
          required: ["none"],
        },
      },
    },
  },
  webExt: {
    firefoxArgs: ["--start-url", "about:debugging#/runtime/this-firefox"],
  },
});

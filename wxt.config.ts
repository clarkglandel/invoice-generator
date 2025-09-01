import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  manifest: {
    content_security_policy: {
      extension_pages: "script-src 'self'; object-src 'self'"
    },
    icons: {
      "16": "/icon/favicon-16x16.png",
      "32": "/icon/favicon-32x32.png"
    },
    action: {
      default_icon: {
      "16": "/icon/favicon-16x16.png",
      "32": "/icon/favicon-32x32.png"
      }
    },
  }
});

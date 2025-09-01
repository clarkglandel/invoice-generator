import { orchestrator } from '../modules';

export default defineContentScript({
  // Add match for the Tera timesheet page
  matches: [
    "https://wise.com/*",
    "https://www.onlinejobs.ph/apply",
    // "https://tera.77soft.com/*" // removed timesheet support
  ],
  main() {
    console.log("🚀 [ContentScript] Content script initialized");
    console.log("🌐 [ContentScript] Current URL:", window.location.href);
    
    // Listen for messages from the popup
    browser.runtime.onMessage.addListener((message) => {
      console.log("📨 [ContentScript] Message received from popup:", message);
      orchestrator.handleMessage(message);
    });

    // Route to appropriate handler based on URL
    console.log("🎯 [ContentScript] Starting URL routing");
    orchestrator.routeByUrl();
  },
});

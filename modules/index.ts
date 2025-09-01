import { fillInvoiceForm } from './invoice-generator';
import { autofillOnlineJobs, initializeAutofillOnlineJobs } from './autofill-onlinejobs';
import { defaultInvoiceData } from './invoice-generator';

// Main orchestrator for handling different sites
export class ContentScriptOrchestrator {
  private static instance: ContentScriptOrchestrator;

  private constructor() {}

  static getInstance(): ContentScriptOrchestrator {
    if (!ContentScriptOrchestrator.instance) {
      ContentScriptOrchestrator.instance = new ContentScriptOrchestrator();
    }
    return ContentScriptOrchestrator.instance;
  }

  // Route to appropriate handler based on URL
  routeByUrl(): void {
    const url = window.location.href;
    console.log("🌐 [Orchestrator] Current URL:", url);
    
    if (url.startsWith("https://www.onlinejobs.ph/apply")) {
      console.log("🎯 [Orchestrator] Routing to OnlineJobs autofill");
      initializeAutofillOnlineJobs();
    } else {
      console.log("🎯 [Orchestrator] Routing to Invoice form filling");
      // Default to invoice form filling for other sites
      this.initializeInvoiceForm();
    }
  }

  // Initialize invoice form filling
  private initializeInvoiceForm(): void {
    console.log("📄 [Orchestrator] Initializing invoice form filling");
    if (document.readyState === "loading") {
      console.log("⏳ [Orchestrator] Document still loading, waiting for DOMContentLoaded");
      document.addEventListener("DOMContentLoaded", () => {
        console.log("✅ [Orchestrator] DOM loaded, filling invoice form");
        fillInvoiceForm(defaultInvoiceData);
      });
    } else {
      console.log("✅ [Orchestrator] Document ready, filling invoice form immediately");
      fillInvoiceForm(defaultInvoiceData);
    }
  }

  // Handle messages from popup
  handleMessage(message: any): void {
    console.log("📨 [Orchestrator] Received message:", message);
    if (message?.type === "fill-invoice-form" && message?.fields) {
      console.log("📋 [Orchestrator] Processing invoice form fill request");
      fillInvoiceForm(message.fields);
    } else {
      console.log("ℹ️ [Orchestrator] Message type not recognized or missing fields");
    }
  }
}

// Export the orchestrator instance
export const orchestrator = ContentScriptOrchestrator.getInstance(); 
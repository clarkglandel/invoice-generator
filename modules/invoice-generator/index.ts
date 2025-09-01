import { fillFormField } from '../shared/utils';

// Fill the invoice form fields
export async function fillInvoiceForm(fields: Record<string, string>): Promise<void> {
  console.log("📄 [Invoice] Starting invoice form fill with fields:", fields);
  
  for (const [key, value] of Object.entries(fields)) {
    console.log(`📝 [Invoice] Processing field: ${key} = ${value}`);
    await fillFormField(key, value);
  }
  
  console.log("✅ [Invoice] Invoice form fill completed");
}

// Default invoice data (can be overridden)
export const defaultInvoiceData: Record<string, string> = {
  // id1: 'value1',
  // id2: 'value2',
};

// Initialize invoice form filling
export function initializeInvoiceForm(data: Record<string, string> = defaultInvoiceData): void {
  console.log("🚀 [Invoice] Initializing invoice form with data:", data);
  if (document.readyState === "loading") {
    console.log("⏳ [Invoice] Document loading, waiting for DOMContentLoaded");
    document.addEventListener("DOMContentLoaded", () => fillInvoiceForm(data));
  } else {
    console.log("✅ [Invoice] Document ready, filling form immediately");
    fillInvoiceForm(data);
  }
} 
// Shared utilities for DOM manipulation
export function waitForElement(
  key: string,
  timeout = 5000
): Promise<HTMLInputElement | HTMLTextAreaElement | null> {
  console.log(`🔍 [Utils] Waiting for element: ${key} (timeout: ${timeout}ms)`);
  
  return new Promise((resolve) => {
    let el: HTMLInputElement | HTMLTextAreaElement | null = null;
    if (key.startsWith(".")) {
      el = document.querySelector(key) as
        | HTMLInputElement
        | HTMLTextAreaElement
        | null;
    } else if (key.startsWith("[")) {
      el = document.querySelector(key) as
        | HTMLInputElement
        | HTMLTextAreaElement
        | null;
    } else {
      el = document.getElementById(key) as
        | HTMLInputElement
        | HTMLTextAreaElement
        | null;
    }
    
    if (el) {
      console.log(`✅ [Utils] Element found immediately: ${key}`);
      return resolve(el);
    }
    
    console.log(`⏳ [Utils] Element not found, setting up observer for: ${key}`);
    const observer = new MutationObserver(() => {
      let el: HTMLInputElement | HTMLTextAreaElement | null = null;
      if (key.startsWith(".")) {
        el = document.querySelector(key) as
          | HTMLInputElement
          | HTMLTextAreaElement
          | null;
      } else if (key.startsWith("[")) {
        el = document.querySelector(key) as
          | HTMLInputElement
          | HTMLTextAreaElement
          | null;
      } else {
        el = document.getElementById(key) as
          | HTMLInputElement
          | HTMLTextAreaElement
          | null;
      }
      if (el) {
        console.log(`✅ [Utils] Element found via observer: ${key}`);
        observer.disconnect();
        resolve(el);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => {
      console.log(`⏰ [Utils] Timeout reached for element: ${key}`);
      observer.disconnect();
      resolve(null);
    }, timeout);
  });
}

// Helper function to fill form fields
export async function fillFormField(
  selector: string,
  value: string
): Promise<void> {
  console.log(`📝 [Utils] Filling field: ${selector} with value: ${value}`);
  const input = await waitForElement(selector);
  if (input) {
    input.value = value;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    console.log(`✅ [Utils] Successfully filled field: ${selector}`);
  } else {
    console.error(`❌ [Utils] Failed to fill field: ${selector} - element not found`);
  }
} 
import { fillFormField } from '../shared/utils';

// Default application data for onlinejobs.ph
export const defaultApplicationData = {
  subject: "[Application] - Fullstack Developer",
  message: `Hi there,\n\nYou can check out my resume here:\nhttps://registry.jsonresume.org/clarkglandel.\n\nI'm available to start right away and happy to chat. I'm actively responding. 🙂\n\nLooking forward to hearing from you!`,
  points: "5"
};

// Autofill for onlinejobs.ph/apply
export async function autofillOnlineJobs(data = defaultApplicationData): Promise<void> {
  console.log("🎯 [OnlineJobs] Starting autofill with data:", data);
  const { subject, message, points } = data;
  
  console.log("📝 [OnlineJobs] Filling subject field");
  await fillFormField("subject", subject);
  
  console.log("📝 [OnlineJobs] Filling message field");
  await fillFormField("message", message);
  
  console.log("📝 [OnlineJobs] Filling points field");
  await fillFormField('[name="points"]', points);
  
  console.log("✅ [OnlineJobs] Autofill completed");
}

// Initialize autofill for online jobs
export function initializeAutofillOnlineJobs(data = defaultApplicationData): void {
  console.log("🚀 [OnlineJobs] Initializing autofill with data:", data);
  if (document.readyState === "loading") {
    console.log("⏳ [OnlineJobs] Document loading, waiting for DOMContentLoaded");
    document.addEventListener("DOMContentLoaded", () => autofillOnlineJobs(data));
  } else {
    console.log("✅ [OnlineJobs] Document ready, starting autofill immediately");
    autofillOnlineJobs(data);
  }
} 
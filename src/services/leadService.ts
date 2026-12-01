export interface DemoRequestPayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  productOrHsCode: string;
  interests: string[];
  message: string;
  submittedAt: string;
}

export interface DemoRequestResponse {
  ok: boolean;
  referenceId?: string;
}

/**
 * Placeholder lead submission function.
 * Wire this to your email endpoint, CRM webhook, or form service (e.g. Formspree / Resend).
 */
export async function submitDemoRequest(
  payload: DemoRequestPayload
): Promise<DemoRequestResponse> {
  await new Promise((resolve) => setTimeout(resolve, 450));

  // Keep payload structured cleanly for downstream webhook/email integration
  void payload;

  return {
    ok: true,
    referenceId: `ME-${Date.now().toString(36).toUpperCase()}`,
  };
}

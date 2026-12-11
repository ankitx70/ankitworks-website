export interface SubmissionResult {
  ok: boolean;
  message?: string;
}

export type SubmitHandler = (
  values: Record<string, string>
) => Promise<SubmissionResult>;

// Send submissions to the Cloudflare Worker, which validates and stores them in D1.
export const workerSubmit: SubmitHandler = async (values) => {
  try {
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });

    let data: SubmissionResult = { ok: false };
    try {
      data = (await res.json()) as SubmissionResult;
    } catch {
      // Keep the generic error below if the server did not return JSON.
    }

    if (!res.ok || !data.ok) {
      return {
        ok: false,
        message: data.message ?? 'Something went wrong while sending your message. Please try again.',
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      message: 'A network error occurred. Please check your connection and try again.',
    };
  }
};

export function validateEmail(email: string): boolean {
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email.trim());
}

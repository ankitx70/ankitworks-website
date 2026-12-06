export interface SubmissionResult {
  ok: boolean;
  message?: string;
}

export type SubmitHandler = (
  values: Record<string, string>
) => Promise<SubmissionResult>;

// Posts to the current site so Netlify Forms can pick up submissions
// when the site is deployed. Swap this for another form service later;
// every form accepts its own handler.
export const netlifySubmit: SubmitHandler = async (values) => {
  try {
    const body = new URLSearchParams({ 'form-name': values.__formName, ...values });
    body.delete('__formName');
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });
    if (!res.ok) {
      return {
        ok: false,
        message: 'Something went wrong while sending your message. Please try again.',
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
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export type NetlifyValues = Record<string, string>;

export async function submitNetlifyForm(formName: string, values: NetlifyValues): Promise<void> {
  const body = new URLSearchParams({
    'form-name': formName,
    'bot-field': '',
    ...values,
  });

  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  if (!response.ok) {
    throw new Error(`Form submission failed (${response.status})`);
  }
}

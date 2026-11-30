const emailPattern = /[\w.+-]+@[\w-]+\.[\w.-]+/;
const phonePattern = /(?:\+?\d[\d\s().-]{7,}\d)/;
const urlPattern = /\b(?:https?:\/\/|www\.)/i;

export function hasContactInfo(value: string): boolean {
  return emailPattern.test(value) || phonePattern.test(value) || urlPattern.test(value);
}

export function noContactInfo(message = 'Do not include emails, phone numbers or links.') {
  return (value: string) => !hasContactInfo(value) || message;
}

export function noContactDetails(message = 'Do not include emails or phone numbers.') {
  return (value: string) => !(emailPattern.test(value) || phonePattern.test(value)) || message;
}

export function checkboxValue(value: boolean): 'yes' | 'no' {
  return value ? 'yes' : 'no';
}

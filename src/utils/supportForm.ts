export interface SupportFormInput {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export type SupportFormErrors = Partial<Record<keyof SupportFormInput, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSupportForm(input: SupportFormInput): SupportFormErrors {
  const errors: SupportFormErrors = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.topic.trim()) {
    errors.topic = 'Please choose a product or compliance topic.';
  }
  if (input.message.trim().length < 12) {
    errors.message = 'Please describe your inquiry in at least 12 characters.';
  }

  return errors;
}

export function buildSupportMailto(
  input: SupportFormInput,
  recipient = 'royalrajawat247@gmail.com'
): string {
  const subject = encodeURIComponent(`[RR Tech Labs Support] ${input.topic.trim()}`);
  const body = encodeURIComponent(
    `Name: ${input.name.trim()}\nEmail: ${input.email.trim()}\nTopic: ${input.topic.trim()}\n\nMessage:\n${input.message.trim()}`
  );
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}

export type ProjectOrderType =
  | '3D Website'
  | 'Mobile App'
  | 'Custom UI'
  | 'Purchase RR App Source-Code License';

export function buildProjectOrderMailto(
  projectType: ProjectOrderType,
  requirement: string,
  recipient = 'royalrajawat247@gmail.com'
): string {
  const cleanReq =
    requirement.trim() || `Interested in ordering a custom ${projectType} from RR Tech Labs.`;
  const subject = encodeURIComponent(`[RR Tech Labs Project Inquiry] ${projectType}`);
  const body = encodeURIComponent(
    `Project Type: ${projectType}\n\nProject Requirement:\n${cleanReq}`
  );
  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}


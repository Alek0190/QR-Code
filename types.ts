
export enum QrCodeType {
  URL = 'url',
  TEXT = 'text',
  CONTACT = 'contact',
}

export interface ContactInfo {
  name: string;
  phone: string;
  email: string;
  organization: string;
  website: string;
}


import { QrCodeType } from './types';

interface Tab {
  id: QrCodeType;
  label: string;
}

export const TABS: Tab[] = [
  { id: QrCodeType.URL, label: 'URL' },
  { id: QrCodeType.TEXT, label: 'Text' },
  { id: QrCodeType.CONTACT, label: 'Contact' },
];

export interface PickedContact {
  name: string;
  phone: string;
}

interface NativeContactRecord {
  name?: string[];
  tel?: string[];
}

interface NavigatorWithContacts extends Navigator {
  contacts?: {
    select: (
      properties: Array<'name' | 'tel'>,
      options?: { multiple?: boolean },
    ) => Promise<NativeContactRecord[]>;
  };
}

/**
 * Checks whether the browser supports the Web Contact Picker API
 * (available on Android Chrome / Edge / Samsung Internet over HTTPS).
 */
export function isContactPickerSupported(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as NavigatorWithContacts;
  return Boolean(nav.contacts && typeof nav.contacts.select === 'function');
}

export function cleanPhoneInput(raw: string): string {
  return raw.replace(/[^\d+]/g, '').trim();
}

/**
 * Opens the phone's native contact picker (one-time in-memory selection, never stored).
 */
export async function pickPhoneContacts(multiple: boolean): Promise<PickedContact[]> {
  if (!isContactPickerSupported()) {
    throw new Error('UNSUPPORTED');
  }
  const nav = navigator as NavigatorWithContacts;
  const selected = await nav.contacts!.select(['name', 'tel'], { multiple });
  return selected
    .map((item) => ({
      name: (item.name?.[0] ?? '').trim(),
      phone: cleanPhoneInput(item.tel?.[0] ?? ''),
    }))
    .filter((item) => item.name.length > 0 || item.phone.length > 0);
}

/**
 * Parses a bulk guest line supporting both "Nama Tamu" and "Nama Tamu | 08123456789".
 */
export function parseBulkGuestLine(line: string): PickedContact {
  const pipeIdx = line.indexOf('|');
  if (pipeIdx === -1) {
    return { name: line.trim(), phone: '' };
  }
  const name = line.slice(0, pipeIdx).trim();
  const phone = cleanPhoneInput(line.slice(pipeIdx + 1));
  return { name: name || phone, phone };
}

export function formatBulkGuestLine(contact: PickedContact): string {
  const name = contact.name.trim() || contact.phone;
  return contact.phone ? `${name} | ${contact.phone}` : name;
}

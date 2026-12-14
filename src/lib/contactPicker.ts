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

function decodeQuotedPrintableUtf8(value: string): string {
  const unfolded = value.replace(/=\r?\n/g, '');
  const bytes: number[] = [];
  for (let i = 0; i < unfolded.length; i++) {
    if (unfolded[i] === '=' && /^[0-9A-Fa-f]{2}$/.test(unfolded.slice(i + 1, i + 3))) {
      bytes.push(parseInt(unfolded.slice(i + 1, i + 3), 16));
      i += 2;
    } else {
      bytes.push(unfolded.charCodeAt(i));
    }
  }
  try {
    return new TextDecoder('utf-8').decode(new Uint8Array(bytes));
  } catch {
    return value;
  }
}

/**
 * Parses one or more contacts from a .vcf (vCard) file as a cross-platform fallback
 * for iOS Safari and Desktop browsers.
 */
export function parseVcfContacts(vcfText: string): PickedContact[] {
  const unfolded = vcfText.replace(/\r?\n[ \t]/g, '');
  const cards = unfolded.split(/BEGIN:VCARD/i).slice(1);
  const contacts: PickedContact[] = [];

  for (const card of cards) {
    let name = '';
    let phone = '';
    const lines = card.split(/\r?\n/);

    for (const line of lines) {
      const colonIdx = line.indexOf(':');
      if (colonIdx === -1) continue;
      const keyPart = line.slice(0, colonIdx).toUpperCase();
      let valPart = line.slice(colonIdx + 1).trim();

      if (keyPart.includes('ENCODING=QUOTED-PRINTABLE')) {
        valPart = decodeQuotedPrintableUtf8(valPart);
      }

      if ((keyPart === 'FN' || keyPart.startsWith('FN;')) && !name) {
        name = valPart.trim();
      } else if ((keyPart === 'N' || keyPart.startsWith('N;')) && !name) {
        const parts = valPart.split(';').map((p) => p.trim()).filter(Boolean);
        if (parts.length > 0) name = parts.reverse().join(' ');
      } else if ((keyPart === 'TEL' || keyPart.startsWith('TEL;')) && !phone) {
        phone = cleanPhoneInput(valPart);
      }
    }

    if (name || phone) {
      contacts.push({ name: name || phone, phone });
    }
  }

  return contacts;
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

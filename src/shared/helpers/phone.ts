import { randomInt } from 'node:crypto';

const issuedPhones = new Set<string>();

/** Generates a synthetic phone number for tests using an invalid Brazilian DDD.
 * The default is 11 digits, with 9 in the mobile prefix to exercise UI formatting.
 * Uniqueness is limited to the current process.
 */
export function generatePhone(length = 11): string {
  if (!Number.isInteger(length) || length < 8 || length > 15) {
    throw new RangeError('Phone length must be between 8 and 15 digits.');
  }

  const prefix = length === 11 ? '009' : '00';
  const randomLength = length - prefix.length;

  for (;;) {
    const digits = Array.from({ length: randomLength }, () => randomInt(0, 10)).join('');
    const phone = `${prefix}${digits}`;

    if (!issuedPhones.has(phone)) {
      issuedPhones.add(phone);
      return phone;
    }
  }
}

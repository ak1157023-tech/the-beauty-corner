import { describe, it, expect } from 'vitest';
import { formatPrice, discountPercent, whatsappLink, telLink } from './format.js';

describe('formatPrice', () => {
  it('formats whole taka without decimals', () => {
    expect(formatPrice(249000)).toBe('৳2,490');
  });
  it('keeps paisa when present', () => {
    expect(formatPrice(129050)).toBe('৳1,290.50');
  });
  it('uses South Asian digit grouping', () => {
    expect(formatPrice(12345600)).toBe('৳1,23,456');
  });
  it('returns an empty string for missing prices', () => {
    expect(formatPrice(null)).toBe('');
  });
});

describe('discountPercent', () => {
  it('rounds the saving', () => {
    expect(discountPercent(299000, 249000)).toBe(17);
  });
  it('is zero without a valid sale price', () => {
    expect(discountPercent(299000, null)).toBe(0);
    expect(discountPercent(299000, 299000)).toBe(0);
  });
});

describe('contact links', () => {
  it('builds a WhatsApp link from an international number', () => {
    expect(whatsappLink('+8801324581626')).toBe('https://wa.me/8801324581626');
  });
  it('builds a tel link', () => {
    expect(telLink('01324581626')).toBe('tel:01324581626');
  });
});

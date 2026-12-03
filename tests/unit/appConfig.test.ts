import { describe, it, expect } from 'vitest';
import { AppConfigSchema } from '../../src/domain/models';

describe('AppConfigSchema access token', () => {
  it.each(['obp_desktop_Token-1', '6a0e9a2c-1f3b-4c8e-9d52-0b7a1c2e4f90', ''])('accepts "%s"', (listenerToken) => {
    expect(AppConfigSchema.parse({ listenerToken }).listenerToken).toBe(listenerToken);
  });

  it('trims surrounding whitespace from a pasted token', () => {
    expect(AppConfigSchema.parse({ listenerToken: ' obp_desktop_Token-1\n' }).listenerToken).toBe('obp_desktop_Token-1');
  });

  it('rejects a value with whitespace inside', () => {
    expect(AppConfigSchema.safeParse({ listenerToken: 'Bearer obp_desktop_Token-1' }).success).toBe(false);
  });
});

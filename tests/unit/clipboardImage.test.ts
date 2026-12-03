import { describe, it, expect, vi } from 'vitest';
import { readImageFromClipboard } from '../../src/main/clipboard-image';

const item = (type: string, content: string) => ({
  types: [type],
  getType: vi.fn().mockResolvedValue(new Blob([content], { type })),
});

describe('readImageFromClipboard', () => {
  it('returns the bytes of the PNG on the clipboard', async () => {
    const clipboard = { read: vi.fn().mockResolvedValue([item('text/plain', 'x'), item('image/png', 'png-bytes')]) };

    const image = await readImageFromClipboard(clipboard);

    expect(new TextDecoder().decode(image!)).toBe('png-bytes');
  });

  it('returns null when there is no image', async () => {
    const clipboard = { read: vi.fn().mockResolvedValue([item('text/plain', 'x')]) };

    expect(await readImageFromClipboard(clipboard)).toBeNull();
  });

  it('returns null for an empty image', async () => {
    const clipboard = { read: vi.fn().mockResolvedValue([item('image/png', '')]) };

    expect(await readImageFromClipboard(clipboard)).toBeNull();
  });
});

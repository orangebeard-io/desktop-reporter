interface ClipboardEntry {
  types: readonly string[];
  getType(type: string): Promise<unknown>;
}

/** The PNG on the clipboard, or null when it holds no image. */
export async function readImageFromClipboard(clipboard: { read(): Promise<ClipboardEntry[]> }): Promise<Uint8Array | null> {
  const entry = (await clipboard.read()).find((candidate) => candidate.types.includes('image/png'));
  if (!entry) return null;
  const png = (await entry.getType('image/png')) as Blob;
  return png.size > 0 ? new Uint8Array(await png.arrayBuffer()) : null;
}

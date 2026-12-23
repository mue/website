/** Reads a short request body, giving up as soon as it is longer than `limit` bytes. */
export async function shortText(request: Request, limit = 4096) {
  const reader = request.body?.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;

  for (let part = await reader?.read(); part && !part.done; part = await reader?.read()) {
    chunks.push(part.value);
    size += part.value.length;

    if (size > limit) {
      await reader?.cancel();
      return '';
    }
  }

  return new TextDecoder().decode(Buffer.concat(chunks)).trim();
}

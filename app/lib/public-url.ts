const MAX_LENGTH = 2048;

export function publicUrl(text: string) {
  if (text.length > MAX_LENGTH || !URL.canParse(text)) {
    return null;
  }

  const url = new URL(text);
  const named = /\.[a-z][a-z\d-]*$/.test(url.hostname);

  return /^https?:$/.test(url.protocol) && !url.port && named ? url : null;
}

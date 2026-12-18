export type CoverPhoto = { src: string; location: string; photographer: string };

/** A random photo from Mue's library (2560px "high" quality), the endpoint the extension uses. */
export async function fetchCoverPhoto(): Promise<CoverPhoto | null> {
  try {
    const res = await fetch('https://api.muetab.com/v2/images/random?quality=high', {
      signal: AbortSignal.timeout(2000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.file) return null;
    return {
      src: data.file,
      location: data.location?.name ?? '',
      photographer: data.photographer ?? '',
    };
  } catch {
    return null;
  }
}

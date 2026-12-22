// Only numeric review IDs travel through setup and sign-in. Never use a
// fragment as a destination URL or as an instruction to perform an action.
export function parseReview(hash: string) {
  const match = /^#layeranvil=([1-9]\d{0,14})(?:\.([1-9]\d{0,14}))?$/.exec(hash);
  if (!match) return null;
  const [, model, profile] = match;
  return {
    model: Number(model),
    profile: profile ? Number(profile) : null,
    url: 'https://makerworld.com/models/' + model + (profile ? '#profileId-' + profile : ''),
  };
}

export function reviewRoute(hash: string): string | null {
  return parseReview(hash) ? '/model-sources?tab=makerworld' + hash : null;
}

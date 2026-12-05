// Server only. Shows real data from Google. If keys are missing or a call fails, nothing is invented.
export type Review = {
  rating: number; text?: { text: string }; relativePublishTimeDescription?: string;
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  googleMapsUri?: string; flagContentUri?: string;
};
export type PlaceReviews = { rating?: number; userRatingCount?: number; googleMapsUri?: string; reviews?: Review[] };
export type Post = { name: string; summary?: string; createTime?: string; searchUrl?: string; media?: { googleUrl?: string; mediaFormat?: string }[] };

export async function getReviews(): Promise<PlaceReviews | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY, id = process.env.GOOGLE_PLACE_ID;
  if (!key || !id) return null;
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(id)}`, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'rating,userRatingCount,reviews,googleMapsUri' },
      cache: 'no-store', // Google does not allow storing review content
    });
    return res.ok ? await res.json() : null;
  } catch { return null; }
}

export async function getPosts(): Promise<Post[]> {
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN, GOOGLE_ACCOUNT_ID, GOOGLE_LOCATION_ID } = process.env;
  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !GOOGLE_REFRESH_TOKEN || !GOOGLE_ACCOUNT_ID || !GOOGLE_LOCATION_ID) return [];
  try {
    const auth = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST', cache: 'no-store',
      body: new URLSearchParams({ client_id: GOOGLE_CLIENT_ID, client_secret: GOOGLE_CLIENT_SECRET, refresh_token: GOOGLE_REFRESH_TOKEN, grant_type: 'refresh_token' }),
    });
    if (!auth.ok) return [];
    const { access_token } = await auth.json();
    const res = await fetch(`https://mybusiness.googleapis.com/v4/accounts/${GOOGLE_ACCOUNT_ID}/locations/${GOOGLE_LOCATION_ID}/localPosts?pageSize=6`, {
      headers: { Authorization: `Bearer ${access_token}` }, cache: 'no-store',
    });
    return res.ok ? ((await res.json()).localPosts ?? []) : [];
  } catch { return []; }
}

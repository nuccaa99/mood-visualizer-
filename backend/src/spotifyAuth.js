let cachedToken = null;
let expiresAt = 0;

export async function getAccessToken() {
  if (cachedToken && Date.now() < expiresAt) {
    return cachedToken;
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    const error = new Error('Spotify credentials are not configured on the server');
    error.status = 500;
    throw error;
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: 'grant_type=client_credentials'
  });

  if (!response.ok) {
    const error = new Error('Failed to authenticate with Spotify');
    error.status = 502;
    throw error;
  }

  const data = await response.json();
  cachedToken = data.access_token;
  expiresAt = Date.now() + (data.expires_in - 60) * 1000;
  return cachedToken;
}

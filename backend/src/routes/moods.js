import { Router } from 'express';
import { getAccessToken } from '../spotifyAuth.js';
import { MOODS, findMood } from '../moods.js';

const router = Router();

router.get('/moods', (req, res) => {
  res.json({ moods: MOODS.map(({ query, ...rest }) => rest) });
});

router.get('/moods/:id/playlists', async (req, res, next) => {
  try {
    const mood = findMood(req.params.id);
    if (!mood) {
      return res.status(404).json({ error: `Unknown mood "${req.params.id}"` });
    }

    const limit = Math.min(Number(req.query.limit) || 12, 20);
    const token = await getAccessToken();

    const url = new URL('https://api.spotify.com/v1/search');
    url.searchParams.set('q', mood.query);
    url.searchParams.set('type', 'playlist');
    url.searchParams.set('limit', String(limit));

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (!response.ok) {
      const error = new Error('Failed to fetch playlists from Spotify');
      error.status = 502;
      throw error;
    }

    const data = await response.json();
    const playlists = (data.playlists?.items ?? [])
      .filter(Boolean)
      .map((playlist) => ({
        id: playlist.id,
        name: playlist.name,
        description: playlist.description ?? '',
        image: playlist.images?.[0]?.url ?? null,
        owner: playlist.owner?.display_name ?? 'Spotify',
        url: playlist.external_urls?.spotify ?? null,
        tracksTotal: playlist.tracks?.total ?? 0
      }));

    res.json({
      mood: { id: mood.id, label: mood.label, emoji: mood.emoji, gradient: mood.gradient },
      playlists
    });
  } catch (err) {
    next(err);
  }
});

router.get('/playlists/:id/tracks', async (req, res, next) => {
  try {
    const limit = Math.min(Number(req.query.limit) || 20, 50);
    const token = await getAccessToken();

    const url = new URL(`https://api.spotify.com/v1/playlists/${req.params.id}/tracks`);
    url.searchParams.set('limit', String(limit));
    url.searchParams.set(
      'fields',
      'items(track(id,name,duration_ms,preview_url,external_urls,artists(name),album(name,images)))'
    );

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` }
    });

    if (!response.ok) {
      const error = new Error('Failed to fetch tracks from Spotify');
      error.status = 502;
      throw error;
    }

    const data = await response.json();
    const tracks = (data.items ?? [])
      .map((item) => item.track)
      .filter(Boolean)
      .map((track) => ({
        id: track.id,
        name: track.name,
        artists: (track.artists ?? []).map((artist) => artist.name).join(', '),
        album: track.album?.name ?? '',
        image: track.album?.images?.[0]?.url ?? null,
        durationMs: track.duration_ms ?? 0,
        previewUrl: track.preview_url,
        url: track.external_urls?.spotify ?? null
      }));

    res.json({ tracks });
  } catch (err) {
    next(err);
  }
});

export default router;

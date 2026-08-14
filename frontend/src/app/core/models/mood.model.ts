export interface Mood {
  id: string;
  label: string;
  emoji: string;
  gradient: [string, string];
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  image: string | null;
  owner: string;
  url: string | null;
  tracksTotal: number;
}

export interface Track {
  id: string;
  name: string;
  artists: string;
  album: string;
  image: string | null;
  durationMs: number;
  previewUrl: string | null;
  url: string | null;
}

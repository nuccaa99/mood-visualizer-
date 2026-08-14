import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Mood, Playlist, Track } from '../models/mood.model';

@Injectable({ providedIn: 'root' })
export class MoodService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  getMoods(): Observable<{ moods: Mood[] }> {
    return this.http.get<{ moods: Mood[] }>(`${this.baseUrl}/moods`);
  }

  getPlaylists(moodId: string): Observable<{ mood: Mood; playlists: Playlist[] }> {
    return this.http.get<{ mood: Mood; playlists: Playlist[] }>(`${this.baseUrl}/moods/${moodId}/playlists`);
  }

  getTracks(playlistId: string): Observable<{ tracks: Track[] }> {
    return this.http.get<{ tracks: Track[] }>(`${this.baseUrl}/playlists/${playlistId}/tracks`);
  }
}

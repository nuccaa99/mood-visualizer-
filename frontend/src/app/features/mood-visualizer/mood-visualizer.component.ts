import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MoodPickerComponent } from './mood-picker/mood-picker.component';
import { PlaylistGridComponent } from './playlist-grid/playlist-grid.component';
import { TrackListComponent } from './track-list/track-list.component';
import { MoodService } from '../../core/services/mood.service';
import { Mood, Playlist, Track } from '../../core/models/mood.model';

@Component({
  selector: 'app-mood-visualizer',
  standalone: true,
  imports: [MoodPickerComponent, PlaylistGridComponent, TrackListComponent],
  templateUrl: './mood-visualizer.component.html',
  styleUrl: './mood-visualizer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MoodVisualizerComponent {
  private readonly moodService = inject(MoodService);

  moods = signal<Mood[]>([]);
  selectedMood = signal<Mood | null>(null);
  playlists = signal<Playlist[]>([]);
  tracks = signal<Track[]>([]);

  playlistsLoading = signal(false);
  tracksLoading = signal(false);
  errorMessage = signal<string | null>(null);

  gradient = computed<[string, string]>(() => this.selectedMood()?.gradient ?? ['#2b2f4a', '#181a2b']);

  constructor() {
    this.moodService.getMoods().subscribe({
      next: ({ moods }) => {
        this.moods.set(moods);
        if (moods.length) {
          this.selectMood(moods[0]);
        }
      },
      error: () => this.errorMessage.set('Could not reach the mood visualizer API. Is the backend running?')
    });
  }

  selectMood(mood: Mood): void {
    if (this.selectedMood()?.id === mood.id) {
      return;
    }

    this.selectedMood.set(mood);
    this.playlists.set([]);
    this.tracks.set([]);
    this.playlistsLoading.set(true);
    this.tracksLoading.set(true);
    this.errorMessage.set(null);

    this.moodService.getPlaylists(mood.id).subscribe({
      next: ({ playlists }) => {
        this.playlists.set(playlists);
        this.playlistsLoading.set(false);
      },
      error: () => {
        this.playlistsLoading.set(false);
        this.errorMessage.set('Could not load playlists for this mood.');
      }
    });

    this.moodService.getTracks(mood.id).subscribe({
      next: ({ tracks }) => {
        this.tracks.set(tracks);
        this.tracksLoading.set(false);
      },
      error: () => {
        this.tracksLoading.set(false);
        this.errorMessage.set('Could not load tracks for this mood.');
      }
    });
  }
}

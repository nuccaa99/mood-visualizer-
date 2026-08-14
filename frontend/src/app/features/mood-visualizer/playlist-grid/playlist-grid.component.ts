import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Playlist } from '../../../core/models/mood.model';

@Component({
  selector: 'app-playlist-grid',
  standalone: true,
  templateUrl: './playlist-grid.component.html',
  styleUrl: './playlist-grid.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PlaylistGridComponent {
  playlists = input.required<Playlist[]>();
  selectedId = input<string | null>(null);
  loading = input(false);
  playlistSelected = output<Playlist>();

  select(playlist: Playlist): void {
    this.playlistSelected.emit(playlist);
  }
}

import { ChangeDetectionStrategy, Component, input } from '@angular/core';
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
  loading = input(false);
}

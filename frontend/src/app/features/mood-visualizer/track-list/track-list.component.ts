import { ChangeDetectionStrategy, Component, ElementRef, input, signal, viewChild } from '@angular/core';
import { Track } from '../../../core/models/mood.model';

@Component({
  selector: 'app-track-list',
  standalone: true,
  templateUrl: './track-list.component.html',
  styleUrl: './track-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TrackListComponent {
  tracks = input.required<Track[]>();
  loading = input(false);

  private readonly audioPlayer = viewChild<ElementRef<HTMLAudioElement>>('audioPlayer');
  playingId = signal<string | null>(null);

  togglePlay(track: Track): void {
    const audio = this.audioPlayer()?.nativeElement;
    if (!audio || !track.previewUrl) {
      return;
    }

    if (this.playingId() === track.id) {
      audio.pause();
      this.playingId.set(null);
      return;
    }

    audio.src = track.previewUrl;
    audio.play();
    this.playingId.set(track.id);
  }

  onEnded(): void {
    this.playingId.set(null);
  }

  formatDuration(ms: number): string {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }
}

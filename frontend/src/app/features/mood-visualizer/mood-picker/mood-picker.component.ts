import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Mood } from '../../../core/models/mood.model';

@Component({
  selector: 'app-mood-picker',
  standalone: true,
  templateUrl: './mood-picker.component.html',
  styleUrl: './mood-picker.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MoodPickerComponent {
  moods = input.required<Mood[]>();
  selectedId = input<string | null>(null);
  moodSelected = output<Mood>();

  select(mood: Mood): void {
    this.moodSelected.emit(mood);
  }
}

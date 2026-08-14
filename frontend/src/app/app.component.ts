import { Component } from '@angular/core';
import { MoodVisualizerComponent } from './features/mood-visualizer/mood-visualizer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MoodVisualizerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {}

import { Component, computed, signal } from '@angular/core';
import frameTemplate from '../frame/frame.component.html' with { loader: 'text' };
import type { FrameState } from '../frame-state';
import { CodeComponent } from './code.component';
import { deviceFeatures } from './device-features';
import { LineSwitchComponent } from './line-switch.component';
import { ViewportFrameComponent } from './viewport-frame.component';

/** The playground: the resizable frame, the signals it reports, the template behind them, and the device features. */
@Component({
  standalone: true,
  selector: 'app-root',
  imports: [CodeComponent, LineSwitchComponent, ViewportFrameComponent],
  templateUrl: './playground.component.html',
  styleUrl: './playground.component.scss',
})
export class PlaygroundComponent {
  readonly state = signal<FrameState | null>(null);

  readonly breakpointRows = computed(() => this.state()?.rows.filter(row => row.group === 'Breakpoints') ?? []);
  readonly compositionRows = computed(() => this.state()?.rows.filter(row => row.group === 'Composition') ?? []);

  readonly device = deviceFeatures();

  // The frame's template, shown as the code the layout comes from.
  readonly frameTemplate = frameTemplate;
}

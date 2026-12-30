import { Component, computed } from '@angular/core';
import { and, between, down, hover, or, pointer, up } from 'ngx-mq';
import { reportToPlayground } from './report';

/** The document inside the playground's frame: a small app shell laid out by the breakpoint signals. */
@Component({
  selector: 'app-root',
  templateUrl: './frame.component.html',
  styleUrl: './frame.component.scss',
})
export class FrameComponent {
  readonly isPhone = down('md');
  readonly isTablet = between('md', 'lg');
  readonly isDesktop = up('lg');

  readonly touchTargets = or(down('md'), pointer('coarse'));
  readonly hoverEffects = and(up('lg'), hover());

  readonly layout = computed(() => (this.isDesktop() ? 'desktop' : this.isTablet() ? 'tablet' : 'phone'));

  readonly cards = [1, 2, 3, 4, 5, 6];

  constructor() {
    reportToPlayground(this);
  }
}

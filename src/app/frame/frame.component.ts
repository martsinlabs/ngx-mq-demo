import { Component, computed } from '@angular/core';
import { between, down, hover, pointer, up } from 'ngx-mq';
import { reportToPlayground } from './report';

/** The document inside the playground's frame: a small app shell laid out by the breakpoint signals. */
@Component({
  standalone: true,
  selector: 'app-root',
  templateUrl: './frame.component.html',
  styleUrl: './frame.component.scss',
})
export class FrameComponent {
  readonly isPhone = down('md');
  readonly isTablet = between('md', 'lg');
  readonly isDesktop = up('lg');

  readonly coarsePointer = pointer('coarse');
  readonly canHover = hover();

  readonly touchTargets = computed(() => this.isPhone() || this.coarsePointer());
  readonly hoverEffects = computed(() => this.isDesktop() && this.canHover());

  readonly layout = computed(() => (this.isDesktop() ? 'desktop' : this.isTablet() ? 'tablet' : 'phone'));

  readonly cards = [1, 2, 3, 4, 5, 6];

  constructor() {
    reportToPlayground(this);
  }
}

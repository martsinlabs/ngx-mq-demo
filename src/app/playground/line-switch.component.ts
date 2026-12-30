import { Component, ElementRef, input, viewChild } from '@angular/core';
import { BrandLogoComponent } from './brand-logo.component';
import { PLAYGROUND_LINES } from './lines';

/** The brand lockup as the version switcher. The menu lists every published line of the playground. */
@Component({
  selector: 'app-line-switch',
  standalone: true,
  imports: [BrandLogoComponent],
  templateUrl: './line-switch.component.html',
  styleUrl: './line-switch.component.scss',
  host: {
    '(document:click)': 'closeOnOutsideClick($event)',
    '(document:keydown.escape)': 'close()',
  },
})
export class LineSwitchComponent {
  readonly version = input.required<string>();
  readonly lines = PLAYGROUND_LINES;

  private readonly details = viewChild.required<ElementRef<HTMLDetailsElement>>('details');

  closeOnOutsideClick(event: Event): void {
    if (event.target instanceof Node && !this.details().nativeElement.contains(event.target)) this.close();
  }

  close(): void {
    this.details().nativeElement.open = false;
  }
}

import { Component, computed, input } from '@angular/core';

/** The lockup's height in pixels and its height in design units. The wordmark baseline sits at 55.21 units. */
const HEIGHT = 34;
const VIEWBOX_HEIGHT = 95;
/** The version starts at this unit after the wordmark. IBM Plex Mono advances 21.6 units per glyph at the version's size. */
const VERSION_X = 271;
const GLYPH_ADVANCE = 21.6;

/** The horizontal brand logo, inlined so the gradient glyph renders, with the line's major version on the wordmark baseline. */
@Component({
  selector: 'app-brand-logo',
  standalone: true,
  templateUrl: './brand-logo.component.html',
  styles:
    ':host { display: inline-flex; } svg { display: block; } .version { font-family: var(--font-mono); fill: var(--text-3); }',
})
export class BrandLogoComponent {
  readonly version = input.required<string>();
  readonly height = HEIGHT;
  readonly versionX = VERSION_X;

  // The lockup ends where the version does. Single-digit lines leave no trailing blank before the next element.
  readonly viewBox = computed(() => `0 0 ${VERSION_X + this.version().length * GLYPH_ADVANCE} ${VIEWBOX_HEIGHT}`);
  readonly width = computed(() => ((VERSION_X + this.version().length * GLYPH_ADVANCE) * HEIGHT) / VIEWBOX_HEIGHT);
}

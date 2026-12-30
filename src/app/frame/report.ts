import { effect } from '@angular/core';
import { breakpointQueries } from '../breakpoint-queries';
import { FRAME_STATE, type FrameState } from '../frame-state';
import type { FrameComponent } from './frame.component';

/** Posts the frame's signals to the playground on every change. Call inside an injection context. */
export function reportToPlayground(frame: FrameComponent): void {
  const queries = breakpointQueries();

  effect(() => {
    const state: FrameState = {
      type: FRAME_STATE,
      layout: frame.layout(),
      rows: [
        { group: 'Breakpoints', code: "isPhone = down('md')", query: queries.down('md'), value: frame.isPhone() },
        {
          group: 'Breakpoints',
          code: "isTablet = between('md', 'lg')",
          query: queries.between('md', 'lg'),
          value: frame.isTablet(),
        },
        { group: 'Breakpoints', code: "isDesktop = up('lg')", query: queries.up('lg'), value: frame.isDesktop() },
        {
          group: 'Composition',
          code: 'touchTargets = computed(() => isPhone() || coarsePointer())',
          query: `${queries.down('md')}, (pointer: coarse)`,
          value: frame.touchTargets(),
        },
        {
          group: 'Composition',
          code: 'hoverEffects = computed(() => isDesktop() && canHover())',
          query: `${queries.up('lg')} and (hover: hover)`,
          value: frame.hoverEffects(),
        },
      ],
    };
    parent.postMessage(state, location.origin);
  });
}

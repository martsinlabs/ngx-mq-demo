import { inject } from '@angular/core';
import { MQ_BREAKPOINT_EPSILON, MQ_BREAKPOINTS } from 'ngx-mq';

/** The query strings ngx-mq builds for the range helpers with the registered map, for display beside each signal. */
export interface BreakpointQueries {
  up(name: string): string;
  down(name: string): string;
  between(min: string, max: string): string;
}

export function breakpointQueries(): BreakpointQueries {
  const map = inject(MQ_BREAKPOINTS);
  const epsilon = inject(MQ_BREAKPOINT_EPSILON);
  const px = (name: string): number => map[name] ?? NaN;
  const exclusive = (name: string): string => `${px(name) - epsilon}px`;

  return {
    up: name => `(min-width: ${px(name)}px)`,
    down: name => `(max-width: ${exclusive(name)})`,
    between: (min, max) => `(min-width: ${px(min)}px) and (max-width: ${exclusive(max)})`,
  };
}

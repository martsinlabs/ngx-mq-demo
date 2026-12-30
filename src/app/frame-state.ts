/** One signal the frame evaluates: the helper call, the query it builds, and the live result. */
export interface SignalRow {
  readonly group: 'Breakpoints' | 'Composition';
  readonly code: string;
  readonly query: string;
  readonly value: boolean;
}

/** The message the frame posts to the playground whenever one of its signals changes. */
export interface FrameState {
  readonly type: 'mq-frame-state';
  readonly layout: 'phone' | 'tablet' | 'desktop';
  readonly rows: readonly SignalRow[];
}

export const FRAME_STATE = 'mq-frame-state';

/** True for a message event carrying a frame state. */
export function isFrameState(data: unknown): data is FrameState {
  return typeof data === 'object' && data !== null && (data as { type?: unknown }).type === FRAME_STATE;
}

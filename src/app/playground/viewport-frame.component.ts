import { Component, DestroyRef, ElementRef, computed, inject, output, signal, viewChild } from '@angular/core';
import { MQ_BREAKPOINTS } from 'ngx-mq';
import { isFrameState, type FrameState } from '../frame-state';

const MIN_WIDTH = 320;
const MAX_WIDTH = 1440;
const FRAME_HEIGHT = 520;
const INITIAL_WIDTH = 1120;

// Below this stage width the ruler goes and the frame fills the stage instead of keeping the ruler's scale.
const NARROW_STAGE = 640;

/** One named width the frame jumps to. */
interface Preset {
  readonly label: string;
  readonly px: number;
}

/**
 * The resizable frame. The document inside is this same app in frame mode. ngx-mq evaluates real media queries
 * against the frame's own viewport and reports every change back through postMessage.
 */
@Component({
  standalone: true,
  selector: 'app-viewport-frame',
  templateUrl: './viewport-frame.component.html',
  styleUrl: './viewport-frame.component.scss',
})
export class ViewportFrameComponent {
  readonly stateChange = output<FrameState>();

  readonly min = MIN_WIDTH;
  readonly max = MAX_WIDTH;
  readonly height = FRAME_HEIGHT;

  readonly presets: readonly Preset[] = [
    { label: 'Phone', px: 390 },
    { label: 'Tablet', px: 820 },
    { label: 'Desktop', px: 1280 },
  ];

  // The registered map drawn as ticks along the ruler, in frame pixels.
  readonly ticks = Object.entries(inject(MQ_BREAKPOINTS))
    .filter(([, px]) => px <= MAX_WIDTH)
    .map(([name, px]) => ({ name, px, at: (px / MAX_WIDTH) * 100 }));

  readonly width = signal(INITIAL_WIDTH);
  readonly dragging = signal(false);

  // Zero until the stage is measured. The frame stays hidden until then.
  private readonly stageWidth = signal(0);
  readonly measured = computed(() => this.stageWidth() > 0);
  readonly narrow = computed(() => this.stageWidth() < NARROW_STAGE);

  // Wide stages scale the whole ruler span so the frame edge lines up with the ticks. Narrow stages fit the frame.
  readonly scale = computed(() => {
    if (!this.measured()) return 1;
    return this.narrow() ? Math.min(1, this.stageWidth() / this.width()) : Math.min(1, this.stageWidth() / MAX_WIDTH);
  });

  readonly rulerWidth = computed(() => MAX_WIDTH * this.scale());

  private readonly stage = viewChild.required<ElementRef<HTMLElement>>('stage');
  private readonly frame = viewChild.required<ElementRef<HTMLElement>>('frame');
  private readonly doc = viewChild.required<ElementRef<HTMLIFrameElement>>('doc');

  constructor() {
    const destroyRef = inject(DestroyRef);

    const onMessage = (event: MessageEvent<unknown>): void => {
      if (event.origin !== location.origin || event.source !== this.doc().nativeElement.contentWindow) return;
      if (isFrameState(event.data)) this.stateChange.emit(event.data);
    };
    window.addEventListener('message', onMessage);
    destroyRef.onDestroy(() => window.removeEventListener('message', onMessage));

    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      // Narrow stages open on the phone preset, the one width they show at full size.
      if (!this.measured() && entry.contentRect.width < NARROW_STAGE) this.width.set(this.presets[0].px);
      this.stageWidth.set(entry.contentRect.width);
    });
    queueMicrotask(() => observer.observe(this.stage().nativeElement));
    destroyRef.onDestroy(() => observer.disconnect());
  }

  setWidth(next: number): void {
    this.width.set(Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, Math.round(next))));
  }

  // Pointer drag on the handle: the pointer's offset from the frame's left edge is the frame width.
  startDrag(event: PointerEvent): void {
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
    this.dragging.set(true);
  }

  drag(event: PointerEvent): void {
    if (!this.dragging()) return;
    const left = this.frame().nativeElement.getBoundingClientRect().left;
    this.setWidth((event.clientX - left) / this.scale());
  }

  endDrag(): void {
    this.dragging.set(false);
  }

  // Keyboard: arrows move by 8 px, with Shift by 64 px, Home and End jump to the ends.
  keydown(event: KeyboardEvent): void {
    const step = event.shiftKey ? 64 : 8;
    const moves: Record<string, number> = {
      ArrowLeft: this.width() - step,
      ArrowDown: this.width() - step,
      ArrowRight: this.width() + step,
      ArrowUp: this.width() + step,
      Home: MIN_WIDTH,
      End: MAX_WIDTH,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    this.setWidth(next);
  }
}

import type { Signal } from '@angular/core';
import {
  anyHover,
  anyPointer,
  colorGamut,
  colorScheme,
  displayMode,
  forcedColors,
  hover,
  orientation,
  pointer,
  prefersContrast,
  reducedMotion,
} from 'ngx-mq';

/** One media feature read from the device itself, with the setting behind it. */
export interface DeviceFeature {
  readonly code: string;
  readonly query: string;
  readonly hint: string;
  readonly value: Signal<boolean>;
}

/** The media feature helpers evaluated against the playground window. Call inside an injection context. */
export function deviceFeatures(): DeviceFeature[] {
  return [
    {
      code: "colorScheme('dark')",
      query: '(prefers-color-scheme: dark)',
      hint: 'The appearance setting of the system.',
      value: colorScheme('dark'),
    },
    {
      code: 'reducedMotion()',
      query: '(prefers-reduced-motion: reduce)',
      hint: 'Reduce motion in the accessibility settings.',
      value: reducedMotion(),
    },
    {
      code: "prefersContrast('more')",
      query: '(prefers-contrast: more)',
      hint: 'Increase contrast in the accessibility settings.',
      value: prefersContrast('more'),
    },
    {
      code: "forcedColors('active')",
      query: '(forced-colors: active)',
      hint: 'The contrast theme on Windows.',
      value: forcedColors('active'),
    },
    {
      code: 'hover()',
      query: '(hover: hover)',
      hint: 'The primary pointer can hover, as a mouse or trackpad does.',
      value: hover(),
    },
    {
      code: 'anyHover()',
      query: '(any-hover: hover)',
      hint: 'Any attached pointer can hover.',
      value: anyHover(),
    },
    {
      code: "pointer('coarse')",
      query: '(pointer: coarse)',
      hint: 'The primary pointer is a finger.',
      value: pointer('coarse'),
    },
    {
      code: "anyPointer('fine')",
      query: '(any-pointer: fine)',
      hint: 'Any attached pointer is precise.',
      value: anyPointer('fine'),
    },
    {
      code: "colorGamut('p3')",
      query: '(color-gamut: p3)',
      hint: 'The display covers the P3 gamut.',
      value: colorGamut('p3'),
    },
    {
      code: "displayMode('standalone')",
      query: '(display-mode: standalone)',
      hint: 'The page runs as an installed app.',
      value: displayMode('standalone'),
    },
    {
      code: "orientation('landscape')",
      query: '(orientation: landscape)',
      hint: 'The window is wider than it is tall.',
      value: orientation('landscape'),
    },
  ];
}

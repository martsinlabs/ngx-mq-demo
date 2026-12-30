import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideTailwindBreakpoints } from 'ngx-mq';

export const appConfig: ApplicationConfig = {
  providers: [
    // Signals drive every update. No Zone.js.
    provideZonelessChangeDetection(),
    // Tailwind's scale: sm 640, md 768, lg 1024, xl 1280, 2xl 1536.
    provideTailwindBreakpoints(),
  ],
};

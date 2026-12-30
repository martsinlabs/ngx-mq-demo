import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { FrameComponent } from './app/frame/frame.component';
import { PlaygroundComponent } from './app/playground/playground.component';

// One build, two documents: the playground, and the frame document the playground loads into its iframe.
const root = new URLSearchParams(location.search).has('frame') ? FrameComponent : PlaygroundComponent;

bootstrapApplication(root, appConfig).catch((error: unknown) => console.error(error));

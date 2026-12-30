# ngx-mq playground

The live demo of [ngx-mq](https://github.com/martsinlabs/ngx-mq) 21 on Angular 21, deployed at
[martsinlabs.github.io/ngx-mq-demo/v21](https://martsinlabs.github.io/ngx-mq-demo/v21/).

The resizable frame holds a small app shell laid out by three breakpoint signals. Dragging the edge
of the frame changes the layout. The rows under the frame show every signal with the query behind it
and the result the browser reports for the frame. The last section reads the media features of the
device itself.

## How it works

The build produces one document. Opened plainly, it is the playground. Opened as `index.html?frame`,
it is the app shell the playground loads into its iframe. ngx-mq evaluates its queries against the
iframe's own viewport and the shell posts every change to the playground through `postMessage`.

- `src/app/frame/` is the shell inside the frame. Its template is shown on the page as the code the
  layout comes from. `report.ts` posts the shell's signals to the playground.
- `src/app/playground/` is the frame with the drag handle, the signal rows, and the device features.

## Develop

```sh
npm install
npm start
```

`npm start` serves the playground on `http://localhost:4200/`. `npm run build` writes the production
build into `dist/`.

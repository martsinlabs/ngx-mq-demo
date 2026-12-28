# ngx-mq demo

Interactive playground for [ngx-mq](https://github.com/martsinlabs/ngx-mq) 22, signal-based media
queries for Angular 22.

Built with Angular 22, standalone and zoneless, with custom CSS and no UI framework. The whole page
reacts to viewport and device changes live, with no subscription code.

## What it shows

- `up`, `down`, and `between` over the Tailwind breakpoint scale.
- The media features `orientation`, `colorScheme`, `reducedMotion`, `prefersContrast`,
  `forcedColors`, `hover`, `anyHover`, `pointer`, `anyPointer`, `colorGamut`, and `displayMode`.
- `and`, `or`, and `not` composing query signals into derived conditions.
- SSR-safe defaults through `provideSsrValue`.

## Develop

```bash
npm start      # ng serve on http://localhost:4200/
npm run build  # production build into dist/
```

Resize the window or open the browser device toolbar. Every chip updates live.

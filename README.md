# ngx-mq demo

The live playground of [ngx-mq](https://github.com/martsinlabs/ngx-mq), one build per release line, published
on GitHub Pages from this repository. The guides and the API reference of the library live at
[martsinlabs.github.io/ngx-mq](https://martsinlabs.github.io/ngx-mq/).

| Line      | Angular | Playground                                                                              | Source                                                               |
| --------- | ------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| ngx-mq 22 | 22      | [martsinlabs.github.io/ngx-mq-demo](https://martsinlabs.github.io/ngx-mq-demo/)         | [demo/v22](https://github.com/martsinlabs/ngx-mq-demo/tree/demo/v22) |
| ngx-mq 21 | 21      | [martsinlabs.github.io/ngx-mq-demo/v21](https://martsinlabs.github.io/ngx-mq-demo/v21/) | [demo/v21](https://github.com/martsinlabs/ngx-mq-demo/tree/demo/v21) |
| ngx-mq 3  | 20      | [martsinlabs.github.io/ngx-mq-demo/v3](https://martsinlabs.github.io/ngx-mq-demo/v3/)   | [demo/v3](https://github.com/martsinlabs/ngx-mq-demo/tree/demo/v3)   |
| ngx-mq 2  | 20      | [martsinlabs.github.io/ngx-mq-demo/v2](https://martsinlabs.github.io/ngx-mq-demo/v2/)   | [demo/v2](https://github.com/martsinlabs/ngx-mq-demo/tree/demo/v2)   |
| ngx-mq 1  | 18      | [martsinlabs.github.io/ngx-mq-demo/v1](https://martsinlabs.github.io/ngx-mq-demo/v1/)   | [demo/v1](https://github.com/martsinlabs/ngx-mq-demo/tree/demo/v1)   |

Every `demo/*` branch is a standalone Angular app with its own README. The Deploy workflow on `main` builds each
branch and publishes them together. The 22 line sits at the root of the site. The older lines sit under their own
paths. Pushing to `main` or to any `demo/*` branch redeploys the whole site.

To open a line in StackBlitz, append its branch to `https://stackblitz.com/github/martsinlabs/ngx-mq-demo/tree/`.

## License

[MIT](./LICENSE) © Martsin Labs

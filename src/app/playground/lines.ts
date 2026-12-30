/** One published line of the playground. The tag names the npm dist-tag the line installs from. */
export interface PlaygroundLine {
  readonly major: string;
  readonly tag: string | null;
  readonly href: string;
}

const SITE = 'https://martsinlabs.github.io/ngx-mq-demo/';

/** Every line, newest first, each at its path on the published site. Frozen lines carry no tag. */
export const PLAYGROUND_LINES: readonly PlaygroundLine[] = [
  { major: '22', tag: 'latest', href: SITE },
  { major: '21', tag: 'v21-lts', href: `${SITE}v21/` },
  { major: '3', tag: null, href: `${SITE}v3/` },
  { major: '2', tag: null, href: `${SITE}v2/` },
  { major: '1', tag: null, href: `${SITE}v1/` },
];

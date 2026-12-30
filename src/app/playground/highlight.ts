/** One colored run of code. Spacing and plain text carry the text kind. */
export interface Token {
  readonly kind: TokenKind;
  readonly text: string;
}

export type TokenKind =
  'fn' | 'ident' | 'string' | 'number' | 'prop' | 'value' | 'keyword' | 'tag' | 'attr' | 'punct' | 'text';

/** The three kinds of code the playground shows. */
export type CodeLanguage = 'call' | 'query' | 'template';

// Helper calls such as isPhone = down('md'). Names before a parenthesis are calls, quoted arguments are strings.
const CALL_TOKEN =
  /(?<string>'[^']*')|(?<fn>[A-Za-z_$][\w$]*(?=\s*\())|(?<number>\d+(?:\.\d+)?)|(?<ident>[A-Za-z_$][\w$]*)|(?<text>\s+)|(?<punct>[^\s])/g;

// Media queries such as (min-width: 768px) and (hover: hover). Features sit before a colon, their values after it.
const QUERY_TOKEN =
  /(?<prop>[a-z][a-z-]*(?=\s*:))|(?<keyword>\b(?:and|or|not|only)\b)|(?<number>\d+(?:\.\d+)?[a-z]*)|(?<value>[a-z][\w-]*)|(?<text>\s+)|(?<punct>[^\s])/g;

// Pieces of an Angular template: control flow, tags with their attributes, interpolations, and text.
const CONTROL_TOKEN = /@(?:else if|if|else|for|switch|case|default|let)\b/y;
const CONTROL_HEAD = /\s*\((?:[^()]|\([^()]*\))*\)/y;
const TAG_OPEN = /<\/?[A-Za-z][\w-]*/y;
const TAG_CLOSE = /\/?>/y;
const SPACE = /\s+/y;
const ATTR_VALUE = /"[^"]*"/y;
const ATTR_NAME = /[^\s=>/"]+/y;
const TEXT_RUN = /[^<{}@]+/y;

/** Splits a code string into colored runs for the given language. */
export function tokenize(code: string, language: CodeLanguage): Token[] {
  if (language === 'call') return scan(code, CALL_TOKEN);
  if (language === 'query') return scan(code, QUERY_TOKEN);
  return scanTemplate(code);
}

function scan(code: string, pattern: RegExp): Token[] {
  const tokens: Token[] = [];
  for (const match of code.matchAll(pattern)) {
    const groups = match.groups ?? {};
    const kind = (Object.keys(groups) as TokenKind[]).find(name => groups[name] !== undefined) ?? 'text';
    tokens.push({ kind, text: match[0] });
  }
  return tokens;
}

function scanTemplate(html: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;

  const push = (kind: TokenKind, text: string): void => {
    if (text.length === 0) return;
    tokens.push({ kind, text });
    index += text.length;
  };

  const take = (pattern: RegExp): string | undefined => {
    pattern.lastIndex = index;
    return pattern.exec(html)?.[0];
  };

  while (index < html.length) {
    if (html.startsWith('{{', index)) {
      const end = html.indexOf('}}', index + 2);
      const close = end === -1 ? html.length : end;
      push('punct', '{{');
      for (const token of scan(html.slice(index, close), CALL_TOKEN)) push(token.kind, token.text);
      push('punct', html.startsWith('}}', index) ? '}}' : '');
      continue;
    }

    const control = take(CONTROL_TOKEN);
    if (control !== undefined) {
      push('keyword', control);
      const head = take(CONTROL_HEAD);
      if (head !== undefined) for (const token of scan(head, CALL_TOKEN)) push(token.kind, token.text);
      continue;
    }

    const tag = take(TAG_OPEN);
    if (tag !== undefined) {
      const open = tag.startsWith('</') ? '</' : '<';
      push('punct', open);
      push('tag', tag.slice(open.length));
      while (index < html.length && take(TAG_CLOSE) === undefined) {
        const piece = take(SPACE) ?? take(ATTR_VALUE) ?? take(ATTR_NAME);
        if (piece === undefined) push('punct', html[index] ?? '');
        else push(piece.startsWith('"') ? 'string' : /^\s/.test(piece) ? 'text' : 'attr', piece);
      }
      push('punct', take(TAG_CLOSE) ?? '');
      continue;
    }

    const char = html[index] ?? '';
    if (char === '{' || char === '}') {
      push('punct', char);
      continue;
    }
    push('text', take(TEXT_RUN) ?? char);
  }

  return tokens;
}

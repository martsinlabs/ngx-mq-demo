/** One colored run of code. Spacing and plain text carry the text kind. */
export interface Token {
  readonly kind: TokenKind;
  readonly text: string;
}

export type TokenKind =
  'fn' | 'ident' | 'string' | 'number' | 'prop' | 'value' | 'keyword' | 'tag' | 'attr' | 'punct' | 'text';

/** The three kinds of code the playground shows. */
export type CodeLanguage = 'call' | 'query' | 'template';

// Every pattern is sticky. Each one matches a single run at the reader's position, with nothing to backtrack through.
const STRING = /'[^']*'/y;
const NAME = /[A-Za-z_$][\w$]*/y;
const CALL_PAREN = /\s*\(/y;
const NUMBER = /\d+(?:\.\d+)?/y;
const WORD = /[a-z][\w-]*/y;
const FEATURE_COLON = /\s*:/y;
const NUMBER_WITH_UNIT = /\d+(?:\.\d+)?[a-z]*/y;
const SPACE = /\s+/y;
const KEYWORDS: ReadonlySet<string> = new Set(['and', 'or', 'not', 'only']);

// Pieces of an Angular template: control flow, tags with their attributes, interpolations, and text.
const CONTROL = /@(?:else if|if|else|for|switch|case|default|let)\b/y;
const CONTROL_HEAD = /\s*\((?:[^()]|\([^()]*\))*\)/y;
const TAG_OPEN = /<\/?[A-Za-z][\w-]*/y;
const TAG_CLOSE = /\/?>/y;
const ATTR_VALUE = /"[^"]*"/y;
const ATTR_NAME = /[^\s=>/"]+/y;
const BRACE = /[{}]/y;
const TEXT_RUN = /[^<{}@]+/y;

/** Splits a code string into colored runs for the given language. */
export function tokenize(code: string, language: CodeLanguage): Token[] {
  if (language === 'template') return scanTemplate(code);
  return scan(code, language === 'call' ? nextCallToken : nextQueryToken);
}

function scan(code: string, next: (read: Reader) => Token): Token[] {
  const read = createReader(code);
  const tokens: Token[] = [];
  while (!read.done()) tokens.push(next(read));
  return tokens;
}

// Helper calls such as isPhone = down('md'). Names before a parenthesis are calls, quoted arguments are strings.
function nextCallToken(read: Reader): Token {
  const string = read.take(STRING);
  if (string !== undefined) return { kind: 'string', text: string };
  const name = read.take(NAME);
  if (name !== undefined) return { kind: read.peek(CALL_PAREN) ? 'fn' : 'ident', text: name };
  const number = read.take(NUMBER);
  if (number !== undefined) return { kind: 'number', text: number };
  const space = read.take(SPACE);
  if (space !== undefined) return { kind: 'text', text: space };
  return { kind: 'punct', text: read.char() };
}

// Media queries such as (min-width: 768px) and (hover: hover). Features sit before a colon, their values after it.
function nextQueryToken(read: Reader): Token {
  const word = read.take(WORD);
  if (word !== undefined) {
    if (read.peek(FEATURE_COLON)) return { kind: 'prop', text: word };
    return { kind: KEYWORDS.has(word) ? 'keyword' : 'value', text: word };
  }
  const number = read.take(NUMBER_WITH_UNIT);
  if (number !== undefined) return { kind: 'number', text: number };
  const space = read.take(SPACE);
  if (space !== undefined) return { kind: 'text', text: space };
  return { kind: 'punct', text: read.char() };
}

function scanTemplate(html: string): Token[] {
  const read = createReader(html);
  const tokens: Token[] = [];
  const push = (kind: TokenKind, text: string | undefined): void => {
    if (text !== undefined && text.length > 0) tokens.push({ kind, text });
  };

  while (!read.done()) {
    if (read.takeText('{{') !== undefined) {
      push('punct', '{{');
      tokens.push(...scan(read.takeUntil('}}'), nextCallToken));
      push('punct', read.takeText('}}'));
      continue;
    }

    const control = read.take(CONTROL);
    if (control !== undefined) {
      push('keyword', control);
      const head = read.take(CONTROL_HEAD);
      if (head !== undefined) tokens.push(...scan(head, nextCallToken));
      continue;
    }

    const tag = read.take(TAG_OPEN);
    if (tag !== undefined) {
      const open = tag.startsWith('</') ? '</' : '<';
      push('punct', open);
      push('tag', tag.slice(open.length));
      scanAttributes(read, push);
      push('punct', read.take(TAG_CLOSE));
      continue;
    }

    const brace = read.take(BRACE);
    if (brace !== undefined) {
      push('punct', brace);
      continue;
    }
    push('text', read.take(TEXT_RUN) ?? read.char());
  }

  return tokens;
}

// The attributes of one tag, up to its closing bracket.
function scanAttributes(read: Reader, push: (kind: TokenKind, text: string | undefined) => void): void {
  while (!read.done() && !read.peek(TAG_CLOSE)) {
    const space = read.take(SPACE);
    if (space !== undefined) {
      push('text', space);
      continue;
    }
    const value = read.take(ATTR_VALUE);
    if (value !== undefined) {
      push('string', value);
      continue;
    }
    const name = read.take(ATTR_NAME);
    if (name !== undefined) push('attr', name);
    else push('punct', read.char());
  }
}

/** Moves through one code string. Sticky patterns match at the current position only. */
interface Reader {
  done(): boolean;
  /** The run the pattern matches at the position, which moves past it. Nothing when the pattern does not match. */
  take(pattern: RegExp): string | undefined;
  /** Whether the pattern matches at the position, which stays put. */
  peek(pattern: RegExp): boolean;
  /** The literal when it sits at the position, which moves past it. */
  takeText(literal: string): string | undefined;
  /** Everything before the next occurrence of the literal, or the rest of the code. The position moves past it. */
  takeUntil(literal: string): string;
  /** The character at the position, which moves past it. */
  char(): string;
}

function createReader(code: string): Reader {
  let index = 0;
  const matchAt = (pattern: RegExp): string | undefined => {
    pattern.lastIndex = index;
    const text = pattern.exec(code)?.[0];
    return text === undefined || text.length === 0 ? undefined : text;
  };
  return {
    done: () => index >= code.length,
    take: pattern => {
      const text = matchAt(pattern);
      if (text !== undefined) index += text.length;
      return text;
    },
    peek: pattern => matchAt(pattern) !== undefined,
    takeText: literal => {
      if (!code.startsWith(literal, index)) return undefined;
      index += literal.length;
      return literal;
    },
    takeUntil: literal => {
      const end = code.indexOf(literal, index);
      const text = code.slice(index, end === -1 ? code.length : end);
      index += text.length;
      return text;
    },
    char: () => code.charAt(index++),
  };
}

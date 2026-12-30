// HTML files imported with `with { loader: 'text' }` arrive as their source text.
declare module '*.html' {
  const text: string;
  export default text;
}

/** Ambient declaration so the TS language server accepts CSS side-effect imports (e.g. globals.css). */
declare module '*.css' {
  const content: Record<string, string>
  export default content
}

/**
 * Injects a raw CMS CSS string as a <style> tag. Renders nothing when empty.
 * Server component — safe to use in any page.
 */
export function CmsStyle({ css }: { css: string }) {
  if (!css) return null
  return <style dangerouslySetInnerHTML={{ __html: css }} />
}

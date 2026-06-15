/**
 * DangerousHTML — safe wrapper for CKEditor/WYSIWYG content from the CMS.
 *
 * Why dangerouslySetInnerHTML here:
 * - Content originates from the Laravel CMS (admin-only input via CKEditor)
 * - It is server-rendered content, not user-supplied
 * - The source is trusted (admin panel, not public form)
 *
 * Usage: <DangerousHTML html={page.content} className="about-text" />
 */

interface DangerousHTMLProps {
  /** Raw HTML string from a trusted CMS source */
  html: string
  className?: string
  as?: keyof React.JSX.IntrinsicElements
}

export function DangerousHTML({ html, className, as: Tag = 'div' }: DangerousHTMLProps) {
  return (
    <Tag
      className={className}
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

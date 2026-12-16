/**
 * Renders text and optionally highlights `[placeholder]` brackets
 * so the user can easily spot fields that still need to be filled in.
 */
export function RichText({ text, highlightPlaceholders = true }) {
  if (!highlightPlaceholders || typeof text !== 'string') {
    return <>{text}</>
  }

  const parts = text.split(/(\[[^\]]+\])/g)
  return (
    <>
      {parts.map((part, idx) =>
        part.startsWith('[') && part.endsWith(']') ? (
          <span key={idx} className="placeholder-highlight">
            {part}
          </span>
        ) : (
          <span key={idx}>{part}</span>
        )
      )}
    </>
  )
}

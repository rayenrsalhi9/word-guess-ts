import type { JSX } from "react"

type PropTypes = {
  statusClassname: string
  generateStatusText: () => string
}

export default function StatusText(
  {statusClassname, generateStatusText}: PropTypes
): JSX.Element {
  return (
   <section 
        className={statusClassname} 
        aria-live="polite"
        role="status"
    >
        { generateStatusText() }
    </section>
  )
}

import type { JSX } from "react"

type propTypes = {
  statusClassname: string
  generateStatusText: () => string
}

export default function StatusText(
  {statusClassname, generateStatusText}: propTypes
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

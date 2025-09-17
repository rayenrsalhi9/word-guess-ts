import type { JSX } from "react"

type StatusTextProps = {
  statusClassname: string
  generateStatusText: () => JSX.Element | null
}

export default function StatusText(
  {statusClassname, generateStatusText}: StatusTextProps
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

export default function StatusText({statusClassname, generateStatusText}) {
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

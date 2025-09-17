import type { JSX } from "react"

type LanguagesProps = {
  languageEl: JSX.Element[]
}

export default function Languages({languageEl}: LanguagesProps): JSX.Element {
  return (
    <section className="languages">{ languageEl }</section>
  )
}

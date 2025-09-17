import type { JSX } from "react"

type LettersProps = {
  wordLetters: JSX.Element[]
}

export default function Letters({wordLetters}: LettersProps): JSX.Element {
  return (
    <section className="letters">{ wordLetters }</section>
  )
}

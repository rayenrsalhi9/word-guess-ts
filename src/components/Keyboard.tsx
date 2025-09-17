import type { JSX } from "react"

type KeyboardProps = {
  keyboard: JSX.Element[]
}

export default function Keyboard({keyboard}: KeyboardProps): JSX.Element {
  return (
    <section className="keyboard">{ keyboard }</section>
  )
}

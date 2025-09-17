import ReactConfetti from "react-confetti"
import type {JSX} from 'react'

type propTypes = {
  isGameWon: boolean
}

export default function Confetti({isGameWon}: propTypes): JSX.Element | null {
  if (!isGameWon) return null
  return <ReactConfetti />
}

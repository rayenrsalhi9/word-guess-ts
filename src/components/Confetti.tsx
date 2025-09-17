import ReactConfetti from "react-confetti"
import type {JSX} from 'react'

export default function Confetti({isGameWon}): JSX.Element | null {
  if (!isGameWon) return null
  return <ReactConfetti />
}

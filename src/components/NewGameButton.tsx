import type { JSX } from "react"

type NewGameButtonProps = {
  isGameOver: boolean
  playNewGame: () => void
}

export default function NewGameButton(
  {isGameOver, playNewGame}: NewGameButtonProps
): JSX.Element | null {
  if (!isGameOver) return null
  return <button className="new-game" onClick={playNewGame}>New Game</button>
}

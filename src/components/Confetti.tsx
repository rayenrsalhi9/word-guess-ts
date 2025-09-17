import ReactConfetti from "react-confetti"

export default function Confetti({isGameWon}) {
  return (
    <>
        {isGameWon ? <ReactConfetti /> : null}
    </>
  )
}

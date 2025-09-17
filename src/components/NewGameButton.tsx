export default function NewGameButton({isGameOver, playNewGame}) {
  return (
    <>
        {
            isGameOver ? 
            <button className="new-game" onClick={playNewGame}>New Game</button> : 
            null 
        }
    </>
  )
}

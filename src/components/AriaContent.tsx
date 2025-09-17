export default function AriaContent({currentWord, guess, languages, wrongGuessCount}) {
  return (
    <section className="sr-only" aria-live="polite" role="status">
        <p>
            {
                currentWord.split('').includes(guess[guess.length - 1]) ?
                `Great! the letter ${guess[guess.length - 1]} is in the word` :
                `Unfortunately, the letter ${guess[guess.length - 1]} is not in the word`
            }
            You have {languages.length - wrongGuessCount} attempts left.
        </p>
        <p>
            {
                `current word is ${currentWord.split('')
                    .map(el => guess.includes(el) ? el + '.' : 'blank.')
                    .join(' ')}`
            }
        </p>
    </section>
  )
}

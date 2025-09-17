import { useState } from "react"

import type { JSX } from "react"
import type { Language } from "./languages"

import clsx from "clsx"

import { languages } from "./languages"
import { getFarewellText, getRandomWord } from "./utils"

import Header from "./components/Header"
import Languages from "./components/Languages"
import Letters from "./components/Letters"
import Keyboard from "./components/Keyboard"
import AriaContent from "./components/AriaContent"
import StatusText from "./components/StatusText"
import Confetti from "./components/Confetti"
import NewGameButton from "./components/NewGameButton"

export default function App() {
    
    // state variables
    const [currentWord, setCurrentWord] = useState<string>((): string => getRandomWord())
    const [guess, setGuess] = useState<string[]>([])
    
    // derived states
    const wrongGuessCount: number = 
      guess
      .filter((letter: string) => !currentWord.split('').includes(letter))
      .length

    const isGameLost: boolean = wrongGuessCount >= languages.length

    const isGameWon: boolean = 
      currentWord
      .split('')
      .every((letter: string) => guess.includes(letter))

    const isGameOver: boolean = isGameLost || isGameWon
    
    // static values
    const statusClassname: string = clsx({
        'status': true,
        'won': isGameWon,
        'lost': isGameLost,
        'farewell': !isGameOver && wrongGuessCount > 0 && !currentWord.split('').includes(guess[guess.length - 1])
    })

    const languageEl: JSX.Element[] = 
        languages
            .map((language: Language, index: number): JSX.Element => {

                const styles: Omit<Language, 'name'> = {
                    backgroundColor: language.backgroundColor,
                    color: language.color
                }

                const classname: string = clsx({
                    'language': true,
                    'lost': index < wrongGuessCount
                })

                return (
                    <span 
                        key={index} 
                        style={styles}
                        className={classname}
                    >
                        {language.name}
                    </span>
                )
    })

    const wordLetters: JSX.Element[] = 
        currentWord.split('').map((letter: string, index: number): JSX.Element => {

            const isMissed: boolean = !guess.includes(letter)
            const classname: string = clsx({ 'missed': isGameLost && isMissed })

            return (
                <span key={index} className={classname}>
                    { guess.includes(letter) || (isGameOver && isMissed) ? letter : '' }
                </span>
            )
    })

    const alphabet = "abcdefghijklmnopqrstuvwxyz"

    const keyboard: JSX.Element[] = alphabet.split('').map((letter: string): JSX.Element => {

        const classname: string = clsx({
            'disabled': guess.includes(letter) || isGameOver,
            'correct': guess.includes(letter) && currentWord.split('').includes(letter),
            'incorrect': guess.includes(letter) && !currentWord.split('').includes(letter)
        })

        return (
            <button 
                key={letter} 
                className={classname}
                onClick={() => handleGuess(letter)}
                disabled={isGameOver}
                aria-disabled={guess.includes(letter)}
                aria-label={`letter ${letter}`}
            >
                {letter}
            </button>
        )
    })

    function generateStatusText(): JSX.Element | null {
        if (!isGameOver) {
            if (wrongGuessCount > 0 && !currentWord.split('').includes(guess[guess.length - 1])) {
                return (
                    <p>
                        { getFarewellText(languages[wrongGuessCount - 1].name) }
                    </p>
                )
            }
        } else if (isGameWon) {
            return (
                <>
                    <h2>You win!</h2>
                    <p>Well done! 🎉</p>
                </>
            )
        } else if (isGameLost) {
            return (
                <>
                    <h2>Game over!</h2>
                    <p>You lose! Better start learning Assembly 😭</p>
                </>
            )
        }
        return null
    }

    function handleGuess(letter: string): void {
        setGuess(
            (prevGuess: string[]): string[] => prevGuess.includes(letter)
                ? prevGuess 
                : [...prevGuess, letter]
        )
    }

    function playNewGame(): void {
        setGuess([])
        setCurrentWord((): string => getRandomWord())
    } 

    return (
        <main className="container">
            
            <Header />

            <StatusText 
                statusClassname={statusClassname} 
                generateStatusText={generateStatusText}
            />

            <Languages languageEl={languageEl} />

            <Letters wordLetters={wordLetters} />

            <AriaContent 
                currentWord={currentWord} 
                guess={guess}
                languages={languages}
                wrongGuessCount={wrongGuessCount}
            />

            <Keyboard keyboard={keyboard} />

            <Confetti isGameWon={isGameWon} />

            <NewGameButton 
                isGameOver={isGameOver} 
                playNewGame={playNewGame}
            />
            
        </main>
    )
}
import React from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';
import GuessInput from '../GuessInput';
import GuessResults from '../GuessResults';
import {
  NUM_OF_GUESSES_ALLOWED,
  NUM_OF_CHARACTERS_ALLOWED,
} from '../../constants';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guess, setGuess] = React.useState('');
  const [allGuesses, setAllGuesses] = React.useState([]);
  const [guessError, setGuessError] = React.useState('');

  const handleSetGuess = (newGuess) => {
    setGuess(newGuess.toUpperCase());
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // validate guess length
    if (guess.length !== NUM_OF_CHARACTERS_ALLOWED) {
      setGuessError(`Guess must be ${NUM_OF_CHARACTERS_ALLOWED} letters long.`);
      return;
    }

    // validate that guess is only letters A-Z
    if (!/^[A-Z]+$/.test(guess)) {
      setGuessError('Guess must only contain letters A-Z.');
      return;
    }

    // validate that word was not previously guessed
    if (allGuesses.includes(guess)) {
      setGuessError('You already guessed that word.');
      return;
    }

    setGuessError('');
    setAllGuesses([...allGuesses, guess]);
    setGuess('');
  };

  return (
    <>
      <GuessResults answer={answer} guesses={allGuesses} />
      <GuessInput
        disabled={allGuesses.length === NUM_OF_GUESSES_ALLOWED}
        guess={guess}
        error={guessError}
        setGuess={handleSetGuess}
        onSubmit={handleSubmit}
      />
    </>
  );
}

export default Game;

import React from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';
import GuessInput from '../GuessInput';
import GuessResults from '../GuessResults';
import {
  NUM_OF_GUESSES_ALLOWED,
  NUM_OF_CHARACTERS_ALLOWED,
} from '../../constants';
import { STATUS, checkGuess } from '../../game-helpers';

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

const GAME_RESULT_SUCCESS = 'success';
const GAME_RESULT_FAIL = 'fail';

function Game() {
  const [allGuesses, setAllGuesses] = React.useState([]);
  const [guess, setGuess] = React.useState('');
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

  /**
   * returns game result:
   * - GAME_RESULT_SUCCESS if last guess was correct
   * - GAME_RESULT_FAIL if last guess was incorrect and user is out of guesses
   * - undefined if last guess was incorrect and user still has guesses
   */
  const gameResult = React.useMemo(() => {
    const numGuesses = allGuesses.length;
    if (numGuesses === 0) return undefined;

    const lastGuess = allGuesses[numGuesses - 1];
    const checkResults = checkGuess(lastGuess, answer);
    console.log('checkResults', checkResults);
    const isCorrect = checkResults.every(
      (result) => result.status === STATUS.correct
    );
    console.log('last word is', lastGuess, isCorrect);
    if (isCorrect) {
      return GAME_RESULT_SUCCESS;
    } else if (!isCorrect && numGuesses === NUM_OF_GUESSES_ALLOWED) {
      return GAME_RESULT_FAIL;
    } else {
      return undefined;
    }
  }, [allGuesses]);

  return (
    <>
      <GuessResults answer={answer} guesses={allGuesses} />
      {gameResult === GAME_RESULT_SUCCESS && (
        <div className='happy banner'>
          <p>
            <strong>Congratulations!</strong> Got it in{' '}
            <strong>
              {allGuesses.length} guess{allGuesses.length > 1 ? 'es' : ''}
            </strong>
            .
          </p>
        </div>
      )}
      {gameResult === GAME_RESULT_FAIL && (
        <div className='sad banner'>
          <p>
            Sorry, the correct answer is <strong>LEARN</strong>.
          </p>
        </div>
      )}
      <GuessInput
        disabled={gameResult !== undefined}
        guess={guess}
        error={guessError}
        setGuess={handleSetGuess}
        onSubmit={handleSubmit}
      />
    </>
  );
}

export default Game;

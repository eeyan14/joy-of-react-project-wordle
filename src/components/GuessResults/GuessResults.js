import React from 'react';
import {
  NUM_OF_GUESSES_ALLOWED,
  NUM_OF_CHARACTERS_ALLOWED,
} from '../../constants';
import { range } from '../../utils';
import { checkGuess } from '../../game-helpers';

const EMPTY_ROW = range(0, NUM_OF_CHARACTERS_ALLOWED, 1, { letter: '' });

function GuessResults({ answer, guesses }) {
  /**
   * for allGuesses, create an array of NUM_OF_GUESSES_ALLOWED length that
   * combines user's existing guesses and fills in the rest with blanks.
   * each item in the array is an array of characters, e.g.
   * [
   *   [
   *     { letter: 'H', status: 'incorrect' },
   *     { letter: 'E', status: 'misplaced' },
   *     { letter: 'L', status: 'incorrect' },
   *     { letter: 'L', status: 'correct' },
   *     { letter: 'O', status: 'incorrect' },
   *   ],
   *   [
   *     { letter: '' },
   *     { letter: '' },
   *     { letter: '' },
   *     { letter: '' },
   *     { letter: '' },
   *   ],
   *   ... for NUM_OF_GUESSES_ALLOWED items
   * ]
   */
  const allGuesses = React.useMemo(() => {
    const guessArr = [];
    guesses.forEach((guess) => guessArr.push(checkGuess(guess, answer)));
    const remainingGuesses = NUM_OF_GUESSES_ALLOWED - guessArr.length;
    for (let i = 0; i < remainingGuesses; i++) {
      guessArr.push(EMPTY_ROW);
    }
    return guessArr;
  }, [guesses, answer]);

  return (
    <div className='guess-results'>
      {allGuesses.map((guess, wordIdx) => (
        <p key={wordIdx} className='guess'>
          {guess.map((letterDetails, letterIdx) => (
            <span
              key={letterIdx}
              className={`cell ${letterDetails.status || ''}`}
            >
              {letterDetails.letter}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}

export default GuessResults;

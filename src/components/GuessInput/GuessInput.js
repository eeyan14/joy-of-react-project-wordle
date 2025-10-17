import React from "react";

function GuessInput({ disabled, guess, error, setGuess, onSubmit }) {
  return (
    <form className="guess-input-wrapper" onSubmit={onSubmit}>
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        id="guess-input"
        type="text"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        disabled={disabled}
      />
      {error && <p className="guess-error">{error}</p>}
    </form>
  );
}

export default GuessInput;

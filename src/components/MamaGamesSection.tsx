import { motion } from 'motion/react';
import { HelpCircle, RotateCcw, Shuffle } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  PETAL_GUESS_PUZZLES,
  SCRAMBLE_PUZZLES,
  WORDLE_PUZZLES,
} from '../data/tributeData';
import { gentleMusic } from '../utils/gentleMusic';
import { FloralDivider } from './BotanicalMotifs';

type ActiveGame = 'wordle' | 'scramble' | 'petal';
type LetterStatus = 'correct' | 'present' | 'absent' | 'empty';

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
];

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

function evaluateGuess(guess: string, target: string): LetterStatus[] {
  const result: LetterStatus[] = Array(target.length).fill('absent');
  const remaining: Record<string, number> = {};

  for (let i = 0; i < target.length; i += 1) {
    if (guess[i] === target[i]) {
      result[i] = 'correct';
    } else {
      remaining[target[i]] = (remaining[target[i]] || 0) + 1;
    }
  }

  for (let i = 0; i < target.length; i += 1) {
    if (result[i] !== 'correct') {
      const ch = guess[i];
      if (remaining[ch] && remaining[ch] > 0) {
        result[i] = 'present';
        remaining[ch] -= 1;
      }
    }
  }

  return result;
}

function shuffleLetters(word: string): string[] {
  const chars = word.split('');
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  if (chars.join('') === word && chars.length > 1) {
    [chars[0], chars[1]] = [chars[1], chars[0]];
  }
  return chars;
}

/* -------------------------------------------------------------------------- */
/* Game 1: Mama's 5-Letter Word Guess                                         */
/* -------------------------------------------------------------------------- */
function MamaWordleGame() {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [solvedCount, setSolvedCount] = useState(0);

  const puzzle = WORDLE_PUZZLES[puzzleIdx];
  const target = puzzle.word;
  const maxAttempts = 6;
  const isWon = guesses.includes(target);
  const isLost = !isWon && guesses.length >= maxAttempts;
  const isRoundOver = isWon || isLost;

  const keyStatuses = useMemo(() => {
    const map: Record<string, LetterStatus> = {};
    const priority: Record<LetterStatus, number> = {
      empty: 0,
      absent: 1,
      present: 2,
      correct: 3,
    };

    guesses.forEach((g) => {
      const evals = evaluateGuess(g, target);
      g.split('').forEach((ch, idx) => {
        const nextStatus = evals[idx];
        const prev = map[ch] ?? 'empty';
        if (priority[nextStatus] > priority[prev]) {
          map[ch] = nextStatus;
        }
      });
    });

    return map;
  }, [guesses, target]);

  const handleKey = useCallback(
    (key: string) => {
      if (isRoundOver) return;
      setFeedback('');

      if (key === 'BACK') {
        setCurrentGuess((prev) => prev.slice(0, -1));
        gentleMusic.playGameChime('tap');
        return;
      }

      if (key === 'ENTER') {
        if (currentGuess.length < target.length) {
          setFeedback('Type all 5 letters first, Mama.');
          return;
        }
        const nextGuesses = [...guesses, currentGuess];
        setGuesses(nextGuesses);
        setCurrentGuess('');

        if (currentGuess === target) {
          setSolvedCount((c) => c + 1);
          gentleMusic.playGameChime('win');
        } else {
          gentleMusic.playGameChime('correct');
        }
        return;
      }

      if (/^[A-Z]$/.test(key) && currentGuess.length < target.length) {
        setCurrentGuess((prev) => prev + key);
        gentleMusic.playGameChime('tap');
      }
    },
    [currentGuess, guesses, isRoundOver, target]
  );

  const handleNextWord = () => {
    setPuzzleIdx((prev) => (prev + 1) % WORDLE_PUZZLES.length);
    setGuesses([]);
    setCurrentGuess('');
    setShowHint(false);
    setFeedback('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2E4DC] pb-4">
        <div>
          <h3 className="text-xl font-semibold text-[#8C4250]">Guess Mama’s 5-Letter Word</h3>
          <p className="text-sm text-[#654A4E]">
            Guess the sweet 5-letter word in 6 tries. Green = exact spot, Gold = in word.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium text-[#9B743B] tabular-nums">
            Puzzle {puzzleIdx + 1} / {WORDLE_PUZZLES.length} · Solved {solvedCount}
          </span>
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#E6D4C3] bg-[#FDF6F0] px-3 py-1.5 text-xs font-medium text-[#8C4250] transition-colors hover:bg-[#FBEAE8] whitespace-nowrap"
          >
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
          </button>
        </div>
      </div>

      {showHint && (
        <div className="rounded-xl border border-[#E6D4C3] bg-[#FDF6F0] px-4 py-3 text-center text-sm text-[#654A4E]">
          Hint: <span className="font-medium text-[#332022]">{puzzle.hint}</span>
        </div>
      )}

      {/* 6 x 5 Letter Grid */}
      <div className="mx-auto flex max-w-[300px] flex-col gap-2">
        {Array.from({ length: maxAttempts }).map((_, rowIdx) => {
          const submitted = guesses[rowIdx];
          const isCurrent = rowIdx === guesses.length && !isRoundOver;
          const displayWord = submitted ?? (isCurrent ? currentGuess : '');
          const statuses = submitted ? evaluateGuess(submitted, target) : [];

          return (
            <div key={rowIdx} className="grid grid-cols-5 gap-2">
              {Array.from({ length: target.length }).map((__, colIdx) => {
                const letter = displayWord[colIdx] ?? '';
                const status = statuses[colIdx] ?? 'empty';

                let tileClass = 'border-[#E6D4C3] bg-[#FFFDF9] text-[#332022]';
                let marker = '';
                if (status === 'correct') {
                  tileClass = 'border-[#5F8564] bg-[#6B9170] text-[#FFFDF9]';
                  marker = '✓';
                } else if (status === 'present') {
                  tileClass = 'border-[#C9A46C] bg-[#C9A46C] text-[#FFFDF9]';
                  marker = '↔';
                } else if (status === 'absent') {
                  tileClass = 'border-[#D9C7C2] bg-[#EDE2DE] text-[#654A4E]';
                  marker = '·';
                } else if (letter) {
                  tileClass = 'border-[#8C4250] bg-[#FBEAE8]/60 text-[#332022]';
                }

                return (
                  <div
                    key={colIdx}
                    className={`relative flex h-12 items-center justify-center rounded-xl border-2 text-lg font-bold transition-transform duration-150 ${tileClass}`}
                  >
                    <span>{letter}</span>
                    {marker && (
                      <span
                        aria-hidden="true"
                        className="absolute right-1 bottom-0.5 text-[10px] leading-none opacity-85"
                      >
                        {marker}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {feedback && (
        <p className="text-center text-sm font-medium text-[#8C4250]" role="status">
          {feedback}
        </p>
      )}

      {isRoundOver && (
        <div className="rounded-2xl border border-[#D8B884] bg-[#FDF6F0] p-5 text-center">
          <p className="font-script text-3xl text-[#8C4250]">
            {isWon ? 'Well Done, Beautiful Mum!' : `The word was ${target}`}
          </p>
          <p className="mt-1 text-sm text-[#654A4E]">
            {isWon ? puzzle.celebration : 'Every try is filled with love — ready for the next word?'}
          </p>
          <button
            type="button"
            onClick={handleNextWord}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#8C4250] px-5 py-2.5 text-sm font-medium text-[#FFFDF9] transition-colors hover:bg-[#753340]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Play Next Word</span>
          </button>
        </div>
      )}

      {/* Touch-friendly QWERTY keyboard */}
      <div className="mx-auto max-w-lg space-y-1.5 select-none">
        {KEYBOARD_ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className="flex justify-center gap-1 sm:gap-1.5">
            {row.map((key) => {
              const status = keyStatuses[key] ?? 'empty';
              const isAction = key === 'ENTER' || key === 'BACK';

              let keyStyle = 'border-[#E6D4C3] bg-[#FFFDF9] text-[#332022] hover:bg-[#FBEAE8]';
              if (status === 'correct') {
                keyStyle = 'border-[#5F8564] bg-[#6B9170] text-[#FFFDF9]';
              } else if (status === 'present') {
                keyStyle = 'border-[#C9A46C] bg-[#C9A46C] text-[#FFFDF9]';
              } else if (status === 'absent') {
                keyStyle = 'border-[#E0D2CE] bg-[#EDE2DE] text-[#654A4E]';
              }

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleKey(key)}
                  className={`flex min-h-11 items-center justify-center rounded-lg border text-xs font-semibold transition-colors sm:text-sm ${
                    isAction ? 'px-2.5 sm:px-3.5' : 'w-8 sm:w-10'
                  } ${keyStyle}`}
                >
                  {key === 'BACK' ? '⌫' : key}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Game 2: Love Letter Scramble                                               */
/* -------------------------------------------------------------------------- */
function LoveScrambleGame() {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const puzzle = SCRAMBLE_PUZZLES[puzzleIdx];
  const target = puzzle.word;

  const [pool, setPool] = useState<Array<{ id: number; ch: string; used: boolean }>>(() =>
    shuffleLetters(target).map((ch, id) => ({ id, ch, used: false }))
  );
  const [pickedIds, setPickedIds] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [solvedCount, setSolvedCount] = useState(0);

  const loadPuzzle = useCallback((nextIdx: number) => {
    const nextWord = SCRAMBLE_PUZZLES[nextIdx].word;
    setPuzzleIdx(nextIdx);
    setPool(shuffleLetters(nextWord).map((ch, id) => ({ id, ch, used: false })));
    setPickedIds([]);
    setShowHint(false);
  }, []);

  const currentAnswer = pickedIds
    .map((id) => pool.find((item) => item.id === id)?.ch ?? '')
    .join('');

  const isSolved = currentAnswer === target;

  useEffect(() => {
    if (isSolved) {
      gentleMusic.playGameChime('win');
      setSolvedCount((c) => c + 1);
    }
  }, [isSolved]);

  const handlePickTile = (id: number) => {
    if (isSolved) return;
    setPool((prev) => prev.map((item) => (item.id === id ? { ...item, used: true } : item)));
    setPickedIds((prev) => [...prev, id]);
    gentleMusic.playGameChime('tap');
  };

  const handleRemoveAt = (slotIdx: number) => {
    if (isSolved) return;
    const removedId = pickedIds[slotIdx];
    if (removedId === undefined) return;
    setPickedIds((prev) => prev.filter((_, idx) => idx !== slotIdx));
    setPool((prev) =>
      prev.map((item) => (item.id === removedId ? { ...item, used: false } : item))
    );
    gentleMusic.playGameChime('tap');
  };

  const handleShufflePool = () => {
    if (isSolved) return;
    setPickedIds([]);
    setPool(shuffleLetters(target).map((ch, id) => ({ id, ch, used: false })));
  };

  const handleRevealNext = () => {
    if (isSolved) return;
    const nextIndex = pickedIds.length;
    if (nextIndex >= target.length) return;
    const neededChar = target[nextIndex];
    const match = pool.find((item) => !item.used && item.ch === neededChar);
    if (match) {
      handlePickTile(match.id);
    } else {
      // Clear wrong partial suffix and place correct letter
      setPickedIds([]);
      setPool((prev) => prev.map((item) => ({ ...item, used: false })));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2E4DC] pb-4">
        <div>
          <h3 className="text-xl font-semibold text-[#8C4250]">Love Letter Scramble</h3>
          <p className="text-sm text-[#654A4E]">
            Tap the scrambled letters in order to spell a beloved family name or word.
          </p>
        </div>
        <span className="text-xs font-medium text-[#9B743B] tabular-nums">
          Word {puzzleIdx + 1} / {SCRAMBLE_PUZZLES.length} · Solved {solvedCount}
        </span>
      </div>

      <div className="rounded-xl border border-[#E6D4C3] bg-[#FDF6F0] px-4 py-3 text-center text-sm text-[#654A4E]">
        Clue: <span className="font-medium text-[#332022]">{puzzle.hint}</span>
        {showHint && (
          <span className="ml-2 text-xs text-[#8C4250]">
            (Starts with “{target[0]}” · {target.length} letters)
          </span>
        )}
      </div>

      {/* Answer slots */}
      <div className="flex flex-wrap justify-center gap-2">
        {target.split('').map((_, idx) => {
          const pickedId = pickedIds[idx];
          const ch = pickedId !== undefined ? pool.find((p) => p.id === pickedId)?.ch : '';

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleRemoveAt(idx)}
              disabled={!ch || isSolved}
              aria-label={ch ? `Remove letter ${ch}` : `Empty letter slot ${idx + 1}`}
              className={`flex h-12 w-11 items-center justify-center rounded-xl border-2 text-lg font-bold transition-colors sm:h-13 sm:w-12 ${
                isSolved
                  ? 'border-[#5F8564] bg-[#6B9170] text-[#FFFDF9]'
                  : ch
                  ? 'border-[#8C4250] bg-[#FBEAE8] text-[#8C4250] hover:bg-[#F3D3D0]'
                  : 'border-dashed border-[#D8B884] bg-[#FFFDF9] text-[#654A4E]'
              }`}
            >
              {ch}
            </button>
          );
        })}
      </div>

      {currentAnswer.length === target.length && !isSolved && (
        <p className="text-center text-sm font-medium text-[#8C4250]">
          Almost there! Tap any letter above to swap it, or click Shuffle.
        </p>
      )}

      {/* Scrambled letter pool */}
      <div className="flex flex-wrap justify-center gap-2">
        {pool.map((tile) => (
          <button
            key={tile.id}
            type="button"
            disabled={tile.used || isSolved}
            onClick={() => handlePickTile(tile.id)}
            className={`flex h-12 w-11 items-center justify-center rounded-xl border text-lg font-bold transition-all sm:w-12 ${
              tile.used
                ? 'border-[#EDE2DE] bg-[#F6EFEC] text-transparent select-none'
                : 'border-[#C9A46C] bg-[#FFFDF9] text-[#332022] shadow-xs hover:-translate-y-0.5 hover:bg-[#FBEAE8]'
            }`}
          >
            {tile.ch}
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleShufflePool}
          disabled={isSolved}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#E6D4C3] bg-[#FFFDF9] px-4 py-2 text-xs font-medium text-[#654A4E] transition-colors hover:bg-[#FDF6F0] disabled:opacity-50"
        >
          <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Shuffle</span>
        </button>

        <button
          type="button"
          onClick={() => setShowHint((v) => !v)}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#E6D4C3] bg-[#FFFDF9] px-4 py-2 text-xs font-medium text-[#654A4E] transition-colors hover:bg-[#FDF6F0]"
        >
          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showHint ? 'Hide Clue' : 'Extra Clue'}</span>
        </button>

        <button
          type="button"
          onClick={handleRevealNext}
          disabled={isSolved}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#FBEAE8] px-4 py-2 text-xs font-medium text-[#8C4250] transition-colors hover:bg-[#F3D3D0] disabled:opacity-50"
        >
          <span>Reveal Next Letter</span>
        </button>
      </div>

      {isSolved && (
        <div className="rounded-2xl border border-[#D8B884] bg-[#FDF6F0] p-5 text-center">
          <p className="font-script text-3xl text-[#8C4250]">Beautifully Solved, Mama!</p>
          <p className="mt-1 text-sm text-[#654A4E]">{puzzle.note}</p>
          <button
            type="button"
            onClick={() => loadPuzzle((puzzleIdx + 1) % SCRAMBLE_PUZZLES.length)}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#8C4250] px-5 py-2.5 text-sm font-medium text-[#FFFDF9] transition-colors hover:bg-[#753340]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Next Scrambled Word</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Game 3: Blooming Rose Phrase Guess                                         */
/* -------------------------------------------------------------------------- */
function BloomingRoseGuessGame() {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);

  const puzzle = PETAL_GUESS_PUZZLES[puzzleIdx];
  const targetChars = puzzle.phrase.split('');
  const uniqueTargetLetters = Array.from(
    new Set(targetChars.filter((ch) => ch !== ' '))
  );
  const wrongGuesses = guessedLetters.filter((ch) => !uniqueTargetLetters.includes(ch));
  const maxPetals = 6;
  const remainingPetals = Math.max(0, maxPetals - wrongGuesses.length);
  const isWon = uniqueTargetLetters.every((ch) => guessedLetters.includes(ch));
  const isLost = !isWon && remainingPetals === 0;
  const isRoundOver = isWon || isLost;

  const handleGuessLetter = (letter: string) => {
    if (isRoundOver || guessedLetters.includes(letter)) return;
    const next = [...guessedLetters, letter];
    setGuessedLetters(next);

    const wonNow = uniqueTargetLetters.every((ch) => next.includes(ch));
    if (wonNow) {
      gentleMusic.playGameChime('win');
    } else if (uniqueTargetLetters.includes(letter)) {
      gentleMusic.playGameChime('correct');
    } else {
      gentleMusic.playGameChime('tap');
    }
  };

  const handleHint = () => {
    if (isRoundOver) return;
    const unguessed = uniqueTargetLetters.filter((ch) => !guessedLetters.includes(ch));
    if (unguessed.length > 0) {
      handleGuessLetter(unguessed[0]);
    }
  };

  const handleNextPhrase = () => {
    setPuzzleIdx((prev) => (prev + 1) % PETAL_GUESS_PUZZLES.length);
    setGuessedLetters([]);
  };

  const petalAngles = [0, 60, 120, 180, 240, 300];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2E4DC] pb-4">
        <div>
          <h3 className="text-xl font-semibold text-[#8C4250]">Blooming Rose Word Guess</h3>
          <p className="text-sm text-[#654A4E]">
            Guess the sweet phrase letter by letter while keeping the rose in full bloom.
          </p>
        </div>
        <span className="text-xs font-medium text-[#9B743B] tabular-nums">
          Petals Remaining: {remainingPetals} / {maxPetals}
        </span>
      </div>

      {/* Rose bloom visual */}
      <div className="flex flex-col items-center gap-4">
        <svg viewBox="0 0 100 100" className="h-24 w-24" aria-hidden="true">
          {petalAngles.map((angle, idx) => {
            const visible = idx < remainingPetals;
            return (
              <path
                key={angle}
                d="M50 50 C38 30, 40 12, 50 10 C60 12, 62 30, 50 50 Z"
                fill={visible ? '#F2B8B5' : '#EDE2DE'}
                stroke={visible ? '#B76E79' : '#D9C7C2'}
                strokeWidth="0.9"
                opacity={visible ? 0.95 : 0.3}
                transform={`rotate(${angle} 50 50)`}
              />
            );
          })}
          <circle cx="50" cy="50" r="10" fill="#C9A46C" />
        </svg>

        <p className="rounded-xl border border-[#E6D4C3] bg-[#FDF6F0] px-4 py-2 text-center text-sm text-[#654A4E]">
          Clue: <span className="font-medium text-[#332022]">{puzzle.hint}</span>
        </p>
      </div>

      {/* Phrase blanks */}
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
        {puzzle.phrase.split(' ').map((word, wIdx) => (
          <div key={wIdx} className="flex gap-1.5">
            {word.split('').map((ch, cIdx) => {
              const revealed = guessedLetters.includes(ch) || isLost;
              return (
                <div
                  key={cIdx}
                  className={`flex h-11 w-9 items-center justify-center rounded-lg border-b-2 text-lg font-bold sm:w-10 ${
                    revealed
                      ? isLost && !guessedLetters.includes(ch)
                        ? 'border-[#8C4250] bg-[#FBEAE8] text-[#8C4250]'
                        : 'border-[#6B9170] bg-[#FDF6F0] text-[#332022]'
                      : 'border-[#C9A46C] bg-[#FFFDF9] text-transparent'
                  }`}
                >
                  {revealed ? ch : '_'}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {isRoundOver ? (
        <div className="rounded-2xl border border-[#D8B884] bg-[#FDF6F0] p-5 text-center">
          <p className="font-script text-3xl text-[#8C4250]">
            {isWon ? 'You Guessed It, Mama!' : `The phrase was “${puzzle.phrase}”`}
          </p>
          <p className="mt-1 text-sm text-[#654A4E]">{puzzle.celebration}</p>
          <button
            type="button"
            onClick={handleNextPhrase}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#8C4250] px-5 py-2.5 text-sm font-medium text-[#FFFDF9] transition-colors hover:bg-[#753340]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Play Next Phrase</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="mx-auto flex max-w-xl flex-wrap justify-center gap-1.5">
            {ALPHABET.map((letter) => {
              const alreadyGuessed = guessedLetters.includes(letter);
              const isHit = alreadyGuessed && uniqueTargetLetters.includes(letter);
              const isMiss = alreadyGuessed && !uniqueTargetLetters.includes(letter);

              return (
                <button
                  key={letter}
                  type="button"
                  disabled={alreadyGuessed}
                  onClick={() => handleGuessLetter(letter)}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg border text-sm font-semibold transition-colors ${
                    isHit
                      ? 'border-[#5F8564] bg-[#6B9170] text-[#FFFDF9]'
                      : isMiss
                      ? 'border-[#E0D2CE] bg-[#EDE2DE] text-[#9A8588]'
                      : 'border-[#E6D4C3] bg-[#FFFDF9] text-[#332022] hover:bg-[#FBEAE8]'
                  }`}
                >
                  {letter}
                </button>
              );
            })}
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={handleHint}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#FBEAE8] px-4 py-2 text-xs font-medium text-[#8C4250] transition-colors hover:bg-[#F3D3D0]"
            >
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Give Me a Letter</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Games Section Container                                               */
/* -------------------------------------------------------------------------- */
export function MamaGamesSection() {
  const [activeGame, setActiveGame] = useState<ActiveGame>('wordle');

  return (
    <section
      id="mama-games"
      className="border-t border-[#EBDAD4]/70 bg-gradient-to-b from-[#FFFDF9] to-[#FDF6F0] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-[0.18em] text-[#9B743B] uppercase">
              A Little Fun Just For You
            </p>
            <h2 className="font-script mt-2 text-4xl text-[#8C4250] sm:text-5xl [text-wrap:balance]">
              Word Guess Games for Sepiso
            </h2>
            <FloralDivider />
            <p className="mt-2 text-sm text-[#654A4E] sm:text-base">
              Relax with a cup of tea and enjoy three gentle word games made with love for you,
              Mama.
            </p>
          </div>

          {/* Segmented Game Selector */}
          <div className="mt-8 flex flex-wrap justify-center gap-2 rounded-2xl border border-[#E6D4C3] bg-[#FDF6F0] p-1.5 sm:inline-flex sm:left-1/2 sm:relative sm:-translate-x-1/2">
            <button
              type="button"
              onClick={() => setActiveGame('wordle')}
              className={`min-h-10 rounded-xl px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap sm:text-sm ${
                activeGame === 'wordle'
                  ? 'bg-[#8C4250] text-[#FFFDF9] shadow-xs'
                  : 'text-[#654A4E] hover:text-[#8C4250]'
              }`}
            >
              1. Guess Mama’s Word
            </button>
            <button
              type="button"
              onClick={() => setActiveGame('scramble')}
              className={`min-h-10 rounded-xl px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap sm:text-sm ${
                activeGame === 'scramble'
                  ? 'bg-[#8C4250] text-[#FFFDF9] shadow-xs'
                  : 'text-[#654A4E] hover:text-[#8C4250]'
              }`}
            >
              2. Love Scramble
            </button>
            <button
              type="button"
              onClick={() => setActiveGame('petal')}
              className={`min-h-10 rounded-xl px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap sm:text-sm ${
                activeGame === 'petal'
                  ? 'bg-[#8C4250] text-[#FFFDF9] shadow-xs'
                  : 'text-[#654A4E] hover:text-[#8C4250]'
              }`}
            >
              3. Blooming Rose Guess
            </button>
          </div>

          {/* Active Game Card */}
          <div className="mt-6 rounded-3xl border border-[#E6D4C3] bg-[#FFFDF9] p-5 shadow-sm sm:p-8">
            {activeGame === 'wordle' && <MamaWordleGame />}
            {activeGame === 'scramble' && <LoveScrambleGame />}
            {activeGame === 'petal' && <BloomingRoseGuessGame />}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

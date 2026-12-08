
import { useCallback, useEffect, useRef, useState } from "react";

import {
  ROUND_DURATION,
  calculateResults,
  getRemainingTime,
  readBest,
  updateBest,
} from "./gameLogic";

const COLORS = [
  { name: "RED", hex: "#EF6461", key: "R" },
  { name: "BLUE", hex: "#5598E8", key: "B" },
  { name: "GREEN", hex: "#43B98A", key: "G" },
  { name: "YELLOW", hex: "#DDAA2E", key: "Y" },
];

const randomItem = (items) =>
  items[Math.floor(Math.random() * items.length)];

function generateQuestion() {
  const word = randomItem(COLORS);
  const matching = Math.random() < 0.35;

  const ink = matching
    ? word
    : randomItem(COLORS.filter((color) => color.name !== word.name));

  return { word, ink };
}

const formatTime = (ms) => `${(ms / 1000).toFixed(2)}s`;

export default function App() {
  const [status, setStatus] = useState("ready");
  const [question, setQuestion] = useState(generateQuestion);
  const [remaining, setRemaining] = useState(ROUND_DURATION);

  const [stats, setStats] = useState({
    correct: 0,
    incorrect: 0,
    times: [],
  });

  const [result, setResult] = useState(null);
  const [best, setBest] = useState(readBest);
  const [feedback, setFeedback] = useState(null);

  const startedAt = useRef(0);
  const questionStartedAt = useRef(0);

  const statsRef = useRef({
    correct: 0,
    incorrect: 0,
    times: [],
  });

  const finished = useRef(false);

  // Finish game and calculate results
  const finishGame = useCallback(() => {
    if (finished.current) return;

    finished.current = true;

    const summary = calculateResults(statsRef.current);

    setResult(summary);
    setStatus("finished");

    setBest((previous) => updateBest(summary, previous));
  }, []);

  // Start or restart game
  const startGame = () => {
    const now = performance.now();

    const initialStats = {
      correct: 0,
      incorrect: 0,
      times: [],
    };

    statsRef.current = initialStats;

    finished.current = false;

    startedAt.current = now;
    questionStartedAt.current = now;

    setStats(initialStats);
    setResult(null);
    setFeedback(null);
    setRemaining(ROUND_DURATION);
    setQuestion(generateQuestion());
    setStatus("running");
  };

  // Countdown timer
  useEffect(() => {
    if (status !== "running") return;

    const interval = window.setInterval(() => {
      const left = getRemainingTime(
        startedAt.current,
        performance.now()
      );

      setRemaining(left);

      if (left <= 0) {
        finishGame();
      }
    }, 40);

    return () => window.clearInterval(interval);
  }, [status, finishGame]);

  // Handle color selection
  const handleAnswer = useCallback(
    (selectedName) => {
      if (status !== "running" || finished.current) return;

      const now = performance.now();

      if (
        getRemainingTime(startedAt.current, now) <= 0
      ) {
        finishGame();
        return;
      }

      const responseTime = now - questionStartedAt.current;

      const correct = selectedName === question.ink.name;

      const previous = statsRef.current;

      const next = {
        correct: previous.correct + (correct ? 1 : 0),
        incorrect: previous.incorrect + (correct ? 0 : 1),
        times: [...previous.times, responseTime],
      };

      statsRef.current = next;

      setStats(next);

      setFeedback({
        correct,
        id: now,
      });

      setQuestion(generateQuestion());

      questionStartedAt.current = now;
    },
    [status, question, finishGame]
  );

  // Keyboard controls
  useEffect(() => {
    if (status !== "running") return;

    const onKeyDown = (event) => {
      if (
        event.repeat ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey
      ) {
        return;
      }

      const selected = COLORS.find(
        (color) => color.key === event.key.toUpperCase()
      );

      if (selected) {
        event.preventDefault();
        handleAnswer(selected.name);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () =>
      window.removeEventListener("keydown", onKeyDown);
  }, [status, handleAnswer]);

  const totalAnswers = stats.correct + stats.incorrect;

  const accuracy = totalAnswers
    ? (stats.correct / totalAnswers) * 100
    : 0;

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="StroopRush home">
          <span className="brand-icon">S</span>
          <span>
            Stroop<span>Rush</span>
          </span>
        </a>

        <div className="header-tag">
          <span className="online-dot" /> BRAIN TRAINING
        </div>
      </header>

      <section className="main-content">
        {/* WELCOME SCREEN */}

        {status === "ready" && (
          <section className="welcome-screen">
            <div className="eyebrow">
              <span>✦</span> THE COGNITIVE CHALLENGE
            </div>

            <h1>
              Think fast.
              <br />
              <span>See beyond words.</span>
            </h1>

            <p className="intro-text">
              Challenge your brain to ignore what it reads and
              focus on what it actually sees.
            </p>

            <div className="instruction-card">
              <div className="instruction-heading">
                <span className="instruction-icon">?</span>

                <div>
                  <h3>How to play</h3>
                  <p>
                    One simple rule. A surprisingly tricky challenge.
                  </p>
                </div>
              </div>

              <div className="example-area">
                <span className="example-label">
                  EXAMPLE QUESTION
                </span>

                <div
                  className="example-word"
                  aria-label="The word BLUE displayed in red"
                >
                  <span style={{ color: "#EF6461" }}>BLUE</span>
                </div>

                <div className="example-answer">
                  <span className="example-arrow">↳</span>

                  <div>
                    <strong>Select RED</strong>
                    <p>
                      The text is red, even though it says BLUE.
                    </p>
                  </div>

                  <span className="correct-mark">✓</span>
                </div>
              </div>

              <div className="instruction-rule">
                <span>!</span>
                <p>
                  <strong>Remember:</strong> Choose the ink color,
                  NOT the word you read.
                </p>
              </div>
            </div>

            <div className="game-details">
              <div>
                <span className="detail-icon">◷</span>
                <strong>60 seconds</strong>
                <small>Timed round</small>
              </div>

              <div>
                <span className="detail-icon">⌨</span>
                <strong>Keyboard + touch</strong>
                <small>Easy controls</small>
              </div>

              <div>
                <span className="detail-icon">↗</span>
                <strong>Instant feedback</strong>
                <small>Track your progress</small>
              </div>
            </div>

            <button
              className="primary-button start-button"
              onClick={startGame}
            >
              Start challenge <span>→</span>
            </button>

            <p className="keyboard-hint">
              No pressure. Just you and your brain.
            </p>
          </section>
        )}

        {/* GAME SCREEN */}

        {status === "running" && (
          <section className="game-screen">
            <div className="game-top">
              <div>
                <span className="section-label">
                  YOUR CHALLENGE
                </span>

                <h2>
                  Stay focused<span>.</span>
                </h2>
              </div>

              <div
                className={`timer-card ${
                  remaining <= 10 ? "timer-warning" : ""
                }`}
              >
                <span className="timer-caption">TIME LEFT</span>

                <strong>
                  {Math.ceil(remaining)}
                  <small>s</small>
                </strong>
              </div>
            </div>

            <div className="timer-track">
              <div
                className="timer-fill"
                style={{
                  width: `${(remaining / ROUND_DURATION) * 100}%`,
                }}
              />
            </div>

            <div className="live-stats">
              <div>
                <span>Correct</span>
                <strong className="stat-green">
                  {stats.correct}
                </strong>
              </div>

              <div>
                <span>Incorrect</span>
                <strong className="stat-red">
                  {stats.incorrect}
                </strong>
              </div>

              <div>
                <span>Accuracy</span>
                <strong>{accuracy.toFixed(0)}%</strong>
              </div>

              <div>
                <span>Answered</span>
                <strong>{totalAnswers}</strong>
              </div>
            </div>

            <div className="question-card">
              <div className="question-heading">
                <span className="question-dot" />
                WHAT COLOR IS THE TEXT?
              </div>

              <div className="word-display" aria-live="polite">
                <span
                  key={`${question.word.name}-${question.ink.name}-${totalAnswers}`}
                  className="stroop-word"
                  style={{ color: question.ink.hex }}
                  aria-label={`The word ${question.word.name} displayed in ${question.ink.name.toLowerCase()} ink`}
                >
                  {question.word.name}
                </span>
              </div>

              <p className="question-instruction">
                Ignore the word. Identify its ink color.
              </p>

              <div className="feedback-space" aria-live="polite">
                {feedback && (
                  <span
                    key={feedback.id}
                    className={
                      feedback.correct
                        ? "feedback-correct"
                        : "feedback-wrong"
                    }
                  >
                    {feedback.correct
                      ? "✓ Correct!"
                      : "✕ Not quite!"}
                  </span>
                )}
              </div>

              <div className="answer-grid">
                {COLORS.map((color) => (
                  <button
                    key={color.name}
                    className="answer-button"
                    onClick={() => handleAnswer(color.name)}
                    aria-label={`Select ${color.name}`}
                    style={{
                      "--answer-color": color.hex,
                    }}
                  >
                    <span className="answer-swatch" />
                    <strong>{color.name}</strong>
                    <kbd>{color.key}</kbd>
                  </button>
                ))}
              </div>

              <div className="keyboard-help">
                Press <kbd>R</kbd> <kbd>B</kbd> <kbd>G</kbd>{" "}
                <kbd>Y</kbd> or tap a color
              </div>
            </div>

            <div className="game-bottom">
              <span>Question {totalAnswers + 1}</span>
              <span>Keep going. You've got this!</span>
            </div>
          </section>
        )}

        {/* RESULTS SCREEN */}

        {status === "finished" && result && (
          <section className="results-screen">
            <div className="result-icon">✦</div>

            <span className="eyebrow">
              CHALLENGE COMPLETED
            </span>

            <h1>
              Well <span>played!</span>
            </h1>

            <p className="result-subtitle">
              Your 60-second brain challenge is complete.
              Here's how you performed.
            </p>

            <div className="score-card">
              <span className="score-label">
                TOTAL CORRECT ANSWERS
              </span>

              <strong className="main-score">
                {result.correct}
              </strong>

              <span className="score-description">
                out of {result.total} questions answered
              </span>

              <div className="result-progress">
                <div
                  style={{
                    width: `${result.accuracy}%`,
                  }}
                />
              </div>

              <strong className="accuracy-text">
                {result.accuracy.toFixed(1)}% accuracy
              </strong>
            </div>

            <div className="result-grid">
              <div className="result-stat">
                <span>✓</span>
                <small>Correct</small>
                <strong>{result.correct}</strong>
              </div>

              <div className="result-stat">
                <span>✕</span>
                <small>Incorrect</small>
                <strong>{result.incorrect}</strong>
              </div>

              <div className="result-stat">
                <span>◷</span>
                <small>Average time</small>
                <strong>{formatTime(result.average)}</strong>
              </div>

              <div className="result-stat">
                <span>⚡</span>
                <small>Fastest</small>
                <strong>{formatTime(result.fastest)}</strong>
              </div>

              <div className="result-stat">
                <span>↗</span>
                <small>Slowest</small>
                <strong>{formatTime(result.slowest)}</strong>
              </div>

              <div className="result-stat">
                <span>◎</span>
                <small>Questions</small>
                <strong>{result.total}</strong>
              </div>
            </div>

            {best && (
              <div className="best-card">
                <span className="best-icon">♛</span>

                <div>
                  <strong>Personal best</strong>
                  <p>
                    {best.correct} correct ·{" "}
                    {best.accuracy.toFixed(1)}% accuracy
                  </p>
                </div>

                <span className="best-badge">SAVED</span>
              </div>
            )}

            <button
              className="primary-button replay-button"
              onClick={startGame}
            >
              <span>↻</span> Play again
            </button>

            <button
              className="secondary-button"
              onClick={() => setStatus("ready")}
            >
              Back to instructions
            </button>
          </section>
        )}
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} StroopRush</span>

        <strong>Powered by Codyza</strong>

        <span>Train your focus. One color at a time.</span>
      </footer>
    </main>
  );
}

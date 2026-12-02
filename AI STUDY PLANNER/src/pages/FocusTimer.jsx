
import { useEffect, useState } from "react";
import "../styles/FocusTimer.css";

function FocusTimer() {
  const [mode, setMode] = useState("focus");
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);

  const timerSettings = {
    focus: 25 * 60,
    short: 5 * 60,
    long: 15 * 60,
  };

  // Timer countdown
  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          setIsRunning(false);

          if (mode === "focus") {
            setSessions((prev) => prev + 1);
          }

          return 0;
        }

        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, mode]);

  // Format seconds into minutes and seconds
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  // Change timer mode
  const changeMode = (newMode) => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(timerSettings[newMode]);
  };

  // Start and pause timer
  const toggleTimer = () => {
    setIsRunning((prev) => !prev);
  };

  // Reset timer
  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(timerSettings[mode]);
  };

  // Calculate progress
  const progress =
    ((timerSettings[mode] - timeLeft) / timerSettings[mode]) * 100;

  return (
    <div className="focus-page">

      {/* Header */}
      <div className="focus-header">
        <span className="focus-tag">STUDY MODE</span>
        <h1>Focus Timer</h1>
        <p>
          Stay focused, avoid distractions, and make every
          study session count.
        </p>
      </div>

      {/* Main Timer Card */}
      <div className="timer-card">

        <div className="timer-tabs">
          <button
            className={mode === "focus" ? "active" : ""}
            onClick={() => changeMode("focus")}
          >
            Focus
          </button>

          <button
            className={mode === "short" ? "active" : ""}
            onClick={() => changeMode("short")}
          >
            Short Break
          </button>

          <button
            className={mode === "long" ? "active" : ""}
            onClick={() => changeMode("long")}
          >
            Long Break
          </button>
        </div>

        {/* Circular Timer */}
        <div
          className="timer-circle"
          style={{
            "--progress": `${progress}%`,
          }}
        >
          <div className="timer-inner">
            <span className="timer-label">
              {mode === "focus" ? "TIME TO FOCUS" : "TAKE A BREAK"}
            </span>

            <h2>{formatTime(timeLeft)}</h2>

            <span className="timer-status">
              {isRunning ? "Keep Going!" : "Ready When You Are"}
            </span>
          </div>
        </div>

        {/* Timer Controls */}
        <div className="timer-controls">

          <button
            className="timer-start"
            onClick={toggleTimer}
            disabled={timeLeft === 0}
          >
            {isRunning ? "Pause" : "Start Focus"}
          </button>

          <button
            className="timer-reset"
            onClick={resetTimer}
          >
            Reset
          </button>

        </div>

        <p className="timer-tip">
          {isRunning
            ? "Stay consistent. You're doing great!"
            : "Take a deep breath and get ready to focus."}
        </p>

      </div>

      {/* Statistics */}
      <div className="focus-stats">

        <div className="focus-stat-card">
          <span className="stat-icon">🎯</span>
          <h3>{sessions}</h3>
          <p>Completed Sessions</p>
        </div>

        <div className="focus-stat-card">
          <span className="stat-icon">⏳</span>
          <h3>{sessions * 25}</h3>
          <p>Focus Minutes</p>
        </div>

        <div className="focus-stat-card">
          <span className="stat-icon">🔥</span>
          <h3>{sessions >= 4 ? "Great!" : "Keep Going"}</h3>
          <p>Daily Motivation</p>
        </div>

      </div>

      {/* Instructions */}
      <div className="focus-instructions">
        <h2>How Pomodoro Works</h2>

        <div className="pomodoro-steps">
          <div>
            <span>01</span>
            <h3>Focus</h3>
            <p>Study for 25 minutes without distractions.</p>
          </div>

          <div>
            <span>02</span>
            <h3>Take a Break</h3>
            <p>Relax for 5 minutes and refresh your mind.</p>
          </div>

          <div>
            <span>03</span>
            <h3>Repeat</h3>
            <p>Complete four sessions and take a longer break.</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default FocusTimer;

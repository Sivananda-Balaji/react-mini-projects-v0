import { useEffect, useRef, useState } from "react";
import { formatTime } from "../utils/utilities";

const StopwatchV2 = () => {
  const [seconds, setSeconds] = useState(0);
  const [status, setStatus] = useState("Ready");
  const startRef = useRef(null);
  const accumulatedRef = useRef(0);

  useEffect(() => {
    let interval = null;
    if (status === "Running") {
      interval = setInterval(() => {
        const elapsedTime =
          accumulatedRef.current + (performance.now() - startRef.current);
        setSeconds(Math.floor(elapsedTime / 1000));
      }, 100);
    }
    return () => {
      clearInterval(interval);
    };
  }, [status]);
  const handleStart = () => {
    startRef.current = performance.now();
    setStatus("Running");
  };
  const handlePause = () => {
    const currentSessionTime = performance.now() - startRef.current;
    accumulatedRef.current += currentSessionTime;
    setSeconds(Math.floor(accumulatedRef.current / 1000));
    setStatus("Paused");
  };

  const handleReset = () => {
    startRef.current = null;
    accumulatedRef.current = 0;
    setSeconds(0);
    setStatus("Ready");
  };
  return (
    <div>
      <h2>Stopwatch - Time based implementation</h2>
      <h3>{formatTime(seconds)}</h3>
      <p>HH:MM:SS</p>
      <p>Status: {status}</p>
      <div>
        <button
          type="button"
          onClick={handleStart}
          disabled={status === "Running"}
        >
          {(status === "Ready" || status === "Running") && "Start"}
          {status === "Paused" && "Resume"}
        </button>
        <button
          type="button"
          onClick={handlePause}
          disabled={status === "Paused" || status === "Ready"}
        >
          Pause
        </button>
        <button
          type="button"
          onClick={handleReset}
          disabled={status === "Ready"}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default StopwatchV2;

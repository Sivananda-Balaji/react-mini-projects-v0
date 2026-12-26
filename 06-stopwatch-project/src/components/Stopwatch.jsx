import { useEffect, useState } from "react";

const Stopwatch = () => {
  const [seconds, setSeconds] = useState(0);
  const [watchStatus, setWatchStatus] = useState("Ready");
  useEffect(() => {
    let watch = null;

    if (watchStatus === "Running") {
      watch = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      clearInterval(watch);
    };
  }, [watchStatus]);
  const handleStart = () => {
    setWatchStatus("Running");
  };
  const handlePause = () => {
    setWatchStatus("Paused");
  };
  const handleReset = () => {
    setWatchStatus("Ready");
    setSeconds(0);
  };
  return (
    <div>
      <h2>Stopwatch</h2>
      <p>{seconds} seconds</p>
      <p>Status: {watchStatus}</p>
      <div>
        <button
          onClick={handleStart}
          type="button"
          disabled={watchStatus === "Running"}
        >
          {(watchStatus === "Ready" || watchStatus === "Running") && "Start"}
          {watchStatus === "Paused" && "Resume"}
        </button>
        <button
          onClick={handlePause}
          type="button"
          disabled={watchStatus === "Ready" || watchStatus === "Paused"}
        >
          Pause
        </button>
        <button
          onClick={handleReset}
          type="button"
          disabled={watchStatus === "Ready"}
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Stopwatch;

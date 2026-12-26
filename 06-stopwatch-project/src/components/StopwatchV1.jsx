import { useEffect, useState } from "react";
import { formatTime } from "../utils/utilities";

const StopwatchV1 = () => {
  const [seconds, setSeconds] = useState(0);
  const [status, setStatus] = useState("Ready");
  useEffect(() => {
    let interval = null;
    if (status === "Running") {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      clearInterval(interval);
    };
  }, [status]);
  const handleReset = () => {
    setStatus("Ready");
    setSeconds(0);
  };
  return (
    <div>
      <h2>Stopwatch - interval based implementation</h2>
      <h3>{formatTime(seconds)}</h3>
      <p>HH:MM:SS</p>
      <p>Status: {status}</p>
      <div>
        <button
          type="button"
          onClick={() => setStatus("Running")}
          disabled={status === "Running"}
        >
          {(status === "Ready" || status === "Running") && "Start"}
          {status === "Paused" && "Resume"}
        </button>
        <button
          type="button"
          onClick={() => setStatus("Paused")}
          disabled={status === "Ready" || status === "Paused"}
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

export default StopwatchV1;

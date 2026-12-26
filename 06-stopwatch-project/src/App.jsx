import "./App.css";
import Stopwatch from "./components/Stopwatch";
import StopwatchV1 from "./components/StopwatchV1";
import StopwatchV2 from "./components/StopwatchV2";

function App() {
  return (
    <>
      <Stopwatch />
      <br />
      <hr style={{ width: "100%" }} />
      <StopwatchV1 />
      <br />
      <hr style={{ width: "100%" }} />
      <StopwatchV2 />
      <br />
      <hr style={{ width: "100%" }} />
    </>
  );
}

export default App;

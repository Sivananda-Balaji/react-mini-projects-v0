import { useSelector } from "react-redux";
import { MAXIMUM, MINIMUM } from "../constants/constants";

const CounterSummary = () => {
  const count = useSelector((state) => state.count);
  const step = useSelector((state) => state.step);
  return (
    <div>
      <h2>Counter Summary</h2>
      <p>Current Count: {count}</p>
      <p>Selected Step: {step}</p>
      <p>Minimum Limit: {MINIMUM}</p>
      <p>Maximum Limit: {MAXIMUM}</p>
    </div>
  );
};

export default CounterSummary;

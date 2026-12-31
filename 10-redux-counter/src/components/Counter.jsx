import { useDispatch, useSelector } from "react-redux";
import {
  decrement,
  increment,
  reset,
  updateStepSelection,
} from "../store/counterActions";
import { MAXIMUM, MINIMUM } from "../constants/constants";

const Counter = () => {
  const count = useSelector((state) => state.count);
  const step = useSelector((state) => state.step);

  const dispatch = useDispatch();

  const handleStepChange = (event) => {
    dispatch(updateStepSelection(+event.target.value));
  };
  const handleDecrement = () => {
    dispatch(decrement());
  };
  const handleIncrement = () => {
    dispatch(increment());
  };
  const handleReset = () => {
    dispatch(reset());
  };
  let statusLabel = "Minimum limit reached";
  if (count > MINIMUM && count < MAXIMUM) {
    statusLabel = "Counter is active";
  }
  if (count === MAXIMUM) {
    statusLabel = "Maximum limit reached";
  }
  const futureIncrementValue = count + step;
  const futureDecrementValue = count - step;
  return (
    <div>
      <h1>Redux Counter</h1>
      <h3>Count: {count}</h3>
      <p>Minimum: {MINIMUM}</p>
      <p>Maximum: {MAXIMUM}</p>
      <div>
        <p>Select Step</p>
        <span>
          <input
            type="radio"
            id="input-1"
            name="step-input"
            checked={step === 1}
            value={1}
            onChange={handleStepChange}
          />
          <label htmlFor="input-1">1</label>
        </span>
        <span>
          <input
            type="radio"
            id="input-5"
            name="step-input"
            checked={step === 5}
            value={5}
            onChange={handleStepChange}
          />
          <label htmlFor="input-5">5</label>
        </span>
        <span>
          <input
            type="radio"
            id="input-10"
            name="step-input"
            checked={step === 10}
            value={10}
            onChange={handleStepChange}
          />
          <label htmlFor="input-10">10</label>
        </span>
      </div>
      <div>
        <button
          type="button"
          onClick={handleDecrement}
          disabled={futureDecrementValue < MINIMUM}
        >
          Decrement
        </button>
        <button
          type="button"
          onClick={handleIncrement}
          disabled={futureIncrementValue > MAXIMUM}
        >
          Increment
        </button>
      </div>
      <div>
        <button
          type="button"
          onClick={handleReset}
          disabled={count === 0 && step === 1}
        >
          Reset
        </button>
      </div>
      <div>
        <p>Status: {statusLabel}</p>
      </div>
    </div>
  );
};

export default Counter;

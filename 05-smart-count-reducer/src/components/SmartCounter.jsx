import { useReducer } from "react";
import Button from "./Button";
import Input from "./Input";
import countReducer from "../reducers/CountReducer";

const SmartCounter = ({ min, max }) => {
  const [state, dispatch] = useReducer(countReducer, {
    count: 0,
    step: 1,
    min,
    max,
  });
  const futureIncrementValue = state.count + state.step;
  const futureDecrementValue = state.count - state.step;
  return (
    <div>
      <h2>Smart Counter</h2>
      <h3>Count: {state.count}</h3>
      <p>Minimum: {min}</p>
      <p>Maximum: {max}</p>
      <br />
      <div>
        <p>Select Steps:</p>
        <Input
          id="input-1"
          name="select-input"
          type="radio"
          labelText={1}
          onChange={() => dispatch({ type: "STEP", payload: 1 })}
          checked={state.step === 1}
        />
        <Input
          id="input-5"
          name="select-input"
          type="radio"
          labelText={5}
          onChange={() => dispatch({ type: "STEP", payload: 5 })}
          checked={state.step === 5}
        />
        <Input
          id="input-10"
          name="select-input"
          type="radio"
          labelText={10}
          onChange={() => dispatch({ type: "STEP", payload: 10 })}
          checked={state.step === 10}
        />
      </div>
      <br />
      <div>
        <Button
          type="button"
          onClick={() => dispatch({ type: "DECREMENT" })}
          disabled={futureDecrementValue < min}
        >
          Decrement
        </Button>
        <Button
          type="button"
          onClick={() => dispatch({ type: "INCREMENT" })}
          disabled={futureIncrementValue > max}
        >
          Increment
        </Button>
      </div>
      <div>
        <Button
          type="button"
          onClick={() => dispatch({ type: "RESET" })}
          disabled={state.count === min && state.step === 1}
        >
          Reset
        </Button>
      </div>
      <br />
      <div>
        {state.count === min && <p>Status: Minimum limit reached</p>}
        {state.count === max && <p>Status: Maximum limit reached</p>}
        {state.count > min && state.count < max && (
          <p>Status: Counter is active</p>
        )}
      </div>
    </div>
  );
};

export default SmartCounter;

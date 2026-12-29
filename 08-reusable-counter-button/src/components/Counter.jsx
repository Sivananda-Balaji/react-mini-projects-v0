import { useCallback, useState } from "react";
import CounterButton from "./CounterButton";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const handleStepValue = (event) => {
    setStep(+event.target.value);
  };
  const handleDecrement = useCallback(() => {
    setCount((prev) => prev - step);
  }, [step]);
  const handleReset = useCallback(() => {
    setCount(0);
  }, []);
  const handleIncrement = useCallback(() => {
    setCount((prev) => prev + step);
  }, [step]);
  console.log("Counter component rendered");
  return (
    <div>
      <h1>Reusable Counter Button</h1>
      <div>
        <h3>Count: {count}</h3>
        <h3>Selected Step: {step}</h3>
      </div>
      <div>
        <span>
          <input
            type="radio"
            id="step-input-1"
            name="step-input"
            checked={step === 1}
            value={1}
            onChange={handleStepValue}
          />
          <label htmlFor="step-input-1">1</label>
        </span>
        <span>
          <input
            type="radio"
            id="step-input-5"
            name="step-input"
            checked={step === 5}
            value={5}
            onChange={handleStepValue}
          />
          <label htmlFor="step-input-5">5</label>
        </span>
        <span>
          <input
            type="radio"
            id="step-input-10"
            name="step-input"
            checked={step === 10}
            value={10}
            onChange={handleStepValue}
          />
          <label htmlFor="step-input-10">10</label>
        </span>
      </div>
      <div>
        <CounterButton
          type="button"
          label="Decrement"
          onClickHandler={handleDecrement}
        />

        <CounterButton
          type="button"
          label="Reset"
          onClickHandler={handleReset}
        />

        <CounterButton
          type="button"
          label="Increment"
          onClickHandler={handleIncrement}
        />
      </div>
    </div>
  );
};

export default Counter;

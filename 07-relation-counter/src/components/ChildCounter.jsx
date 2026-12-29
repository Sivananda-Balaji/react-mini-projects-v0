import { memo, useState } from "react";

const ChildCounter = ({ name }) => {
  const [count, setCount] = useState(0);
  console.log("Child Compnent Rendered.");
  return (
    <div>
      <h2>Child Counter</h2>
      <h3>Child Name: {name}</h3>
      <h3>Child Count: {count}</h3>
      <div>
        <button onClick={() => setCount((prev) => prev - 1)}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
        <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      </div>
    </div>
  );
};

export default memo(ChildCounter);

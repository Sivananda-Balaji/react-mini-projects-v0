import { useState } from "react";
import ChildCounter from "./ChildCounter";

const ParentCounter = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("John");
  const handleNameChange = () => {
    setName((prev) => (prev === "John" ? "John Wick" : "John"));
  };
  console.log("Parent Component Rendered.");
  return (
    <div>
      <h1>Parent Counter</h1>
      <div>
        <h3>Parent Count: {count}</h3>
      </div>
      <div>
        <button onClick={() => setCount((prev) => prev - 1)}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
        <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      </div>
      <div>
        <button onClick={handleNameChange}>Toggle Child Name</button>
      </div>
      <hr />
      <div>
        <ChildCounter name={name} />
      </div>
      <hr />
    </div>
  );
};

export default ParentCounter;

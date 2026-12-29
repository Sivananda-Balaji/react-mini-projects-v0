import { memo } from "react";

const CounterButton = ({ label, onClickHandler, ...props }) => {
  console.log(`${label} button rendered`);
  return (
    <button onClick={onClickHandler} {...props}>
      {label}
    </button>
  );
};

export default memo(CounterButton);

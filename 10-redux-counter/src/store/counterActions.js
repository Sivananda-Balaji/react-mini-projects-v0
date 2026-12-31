import {
  DECREMENT,
  INCREMENT,
  RESET,
  STEP_SELECTION,
} from "./counterActionTypes";

export const increment = () => {
  return {
    type: INCREMENT,
  };
};

export const decrement = () => {
  return {
    type: DECREMENT,
  };
};

export const reset = () => {
  return {
    type: RESET,
  };
};

export const updateStepSelection = (value) => {
  return {
    type: STEP_SELECTION,
    payload: value,
  };
};

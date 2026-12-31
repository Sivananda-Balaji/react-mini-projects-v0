import { MAXIMUM, MINIMUM } from "../constants/constants";
import {
  DECREMENT,
  INCREMENT,
  RESET,
  STEP_SELECTION,
} from "./counterActionTypes";

const initialState = {
  count: 0,
  step: 1,
};

const counterReducer = (state = initialState, action) => {
  if (action.type === INCREMENT) {
    const updatedCount = state.count + state.step;
    if (updatedCount > MAXIMUM) {
      return state;
    }
    return { ...state, count: updatedCount };
  }
  if (action.type === DECREMENT) {
    const updatedCount = state.count - state.step;
    if (updatedCount < MINIMUM) {
      return state;
    }
    return { ...state, count: updatedCount };
  }
  if (action.type === RESET) {
    return initialState;
  }

  if (action.type === STEP_SELECTION) {
    const validStep =
      action.payload === 1 || action.payload === 5 || action.payload === 10;
    if (!validStep) {
      return state;
    }
    return {
      ...state,
      step: action.payload,
    };
  }

  return state;
};

export default counterReducer;

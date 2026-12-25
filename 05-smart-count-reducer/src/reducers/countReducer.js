const countReducer = (state, action) => {
  if (action.type === "INCREMENT") {
    const updatedCount = state.count + state.step;
    if (updatedCount > state.max) {
      return state;
    }
    return { ...state, count: updatedCount };
  }
  if (action.type === "DECREMENT") {
    const updatedCount = state.count - state.step;
    if (updatedCount < state.min) {
      return state;
    }
    return { ...state, count: updatedCount };
  }
  if (action.type === "RESET") {
    return { ...state, count: 0, step: 1 };
  }
  if (action.type === "STEP") {
    return { ...state, step: action.payload };
  }
  return state;
};

export default countReducer;

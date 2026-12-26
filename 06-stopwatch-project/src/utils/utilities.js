export const formatTime = (seconds) => {
  const hour = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  const secondsVal = Math.floor(seconds % 60);
  return `${String(hour).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secondsVal).padStart(2, "0")}`;
};

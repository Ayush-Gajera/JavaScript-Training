import { useEffect, useState } from "react";
function Assignment2() {
  const [count, setCount] = useState(0);
  const [timerFlag, setTimerFlag] = useState(false);
  useEffect(() => {
    let intervalId;
    if (timerFlag) {
      intervalId = setInterval(() => {
        setCount((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      clearInterval(intervalId);
    };
  }, [timerFlag]);

  return (
    <>
      <h2>Question</h2>
      <p>
        Create a component that starts a setInterval when it mounts, updates a
        counter every second, and clears the interval in a useEffect cleanup.
        Unmount the component (e.g. toggle with a button) and confirm the
        interval stops (no console errors or extra ticks).
      </p>
      <h2>Sollution</h2>
      <div>
        <h3> Timer: {count}</h3>
      </div>
      <button onClick={() => setTimerFlag((prev) => !prev)}>
        {timerFlag ? "Stop" : "Start"} Timer
      </button>
    </>
  );
}
export default Assignment2;

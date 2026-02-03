import { useEffect, useState } from "react";
const TIMER = 3000;
function ProgressBar({ max }) {
  const [remainingTime, setRemainingTime] = useState(TIMER);
  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingTime((prev) => prev - 10);
    }, 10);
    return () => {
      clearInterval(timer);
    };
  }, []);
  return <progress value={remainingTime} max={max} />;
}

export default function DeleteConfirmation({ onConfirm, onCancel }) {
  useEffect(() => {
    console.log("TIMEOUT SET");
    const timer = setTimeout(() => {
      onConfirm();
    }, TIMER);
    return () => {
      console.log("CLEANING TIMEOUT");
      clearTimeout(timer);
    };
  }, [onConfirm]);
  return (
    <div id="delete-confirmation">
      <h2>Are you sure?</h2>
      <p>Do you really want to remove this place?</p>
      <div id="confirmation-actions">
        <button onClick={onCancel} className="button-text">
          No
        </button>
        <button onClick={onConfirm} className="button">
          Yes
        </button>
      </div>
      <ProgressBar max={TIMER} />
    </div>
  );
}

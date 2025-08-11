import { useEffect, useState } from "react";

function QuestionTimer({ timeout, onTimeOut,mode }) {
  const [remainingTime, setRemainingTime] = useState(timeout);

  useEffect(() => {
    const timer = setTimeout(onTimeOut, timeout);

    return () => {
      clearTimeout(timer);
    };
  }, [onTimeOut, timeout]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime((prev) => prev - 100);
    }, 100);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div>
      <progress
        value={remainingTime}
        max={timeout}
        id="question-time"
        className={mode}
      ></progress>
    </div>
  );
}

export default QuestionTimer;

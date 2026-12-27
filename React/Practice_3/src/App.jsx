import React, { useState, useEffect } from "react";
import InputTimer from "./components/InputTimer";
import ShowTimer from "./components/ShowTimer";


const App = () => {
  const [isStart, setIsStart] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [second, setSecond] = useState(0);
  const [timerId, setTimerId] = useState(0);  

  console.log(timerId);
  

  const handleStart = () => {
    if (hours < 0 || minutes < 0 || second <= 0) {
      alert("Input value is required");
      return;
    } else {
      setIsStart(true);
    }
  }

  const handleReset = () => {
    setIsStart(false);
    setHours(0);
    setMinutes(0);
    setSecond(0);
    clearInterval(timerId);

  }

  const handlePause = () => {
    setIsPaused(true);
    clearInterval(timerId);
  }

  const handleResume = () => {
    setIsPaused(false);
    runTimer(hours,minutes,second);
  }

  const handleInput = (e) => {
    let value = parseInt(e.target.value);
    if(e.target.id === 'hr'){
      setHours(value);
    } else if(e.target.id === 'min') {
      setMinutes(value);
    } else {
      setSecond(value);
    }
  }

  const runTimer = (hr,min,sec,tid) => {
      if(sec > 0){
        setSecond((s) => s-1);
      } else if(sec == 0 && min > 0){
        setSecond(59);
        setMinutes((m) => m - 1);
      } else if(min === 0){
        setHours((h) => h - 1);
        setSecond(59);
        setMinutes(59);
      }

      if(sec === 0 && min === 0 && hr === 0){
        setHours(0);
        setMinutes(0);
        setSecond(0);
        clearInterval(tid);
        alert("Counter is finished")
      }
  }

  useEffect(() => {
    let tid;
    if(isStart){
      tid = setInterval(() => {
        console.log("Timer chal raha hai, ID:", tid);
        runTimer(hours,minutes,second,tid);
      }, 1000);
      setTimerId(tid);
    }

    return () => {
      clearInterval(tid);
    }
  }, [isStart,hours,minutes,second])
  

  return (
    <div className="main">
      <div className="flex flex-col items-center gap-7 mt-4">
        <h1 className="heading">Countdown Timer</h1>
        {!isStart && (
          <InputTimer handleInput={handleInput} handleStart={handleStart} />
        )}

        {isStart && (
          <ShowTimer
            hours={hours}
            minutes={minutes}
            second={second}
            isPaused={isPaused}
            handleResume={handleResume}
            handlePause={handlePause}
            handleReset={handleReset}
          />
        )}
      </div>
    </div>
  );
};

export default App;

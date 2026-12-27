import React from 'react'

const ShowTimer = ({hours,minutes,second,isPaused,handleResume,handlePause,handleReset}) => {
  return (
    <div>
      <div className="countdown flex flex-col items-center gap-6">
        <div className="flex gap-3 text-7xl">
          <div>{hours < 10 ? `0${hours}` : hours}</div>
          <span>:</span>
          <div>{minutes < 10 ? `0${minutes}` : minutes}</div>
          <span>:</span>
          <div>{second < 10 ? `0${second}` : second}</div>
        </div>
        <div className="flex gap-4">
          {isPaused ? (
            <button
              onClick={handleResume}
              className="bg-purple-500 self-center py-2 px-6 rounded-2xl font-bold cursor-pointer"
            >
              Resume
            </button>
          ) : (
            <button
              onClick={handlePause}
              className="bg-purple-500 self-center py-2 px-6 rounded-2xl font-bold cursor-pointer"
            >
              Pause
            </button>
          )}
          <button
            onClick={handleReset}
            className="bg-purple-500 self-center py-2 px-6 rounded-2xl font-bold cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShowTimer

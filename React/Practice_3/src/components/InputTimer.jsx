import React from 'react'

const InputTimer = ({handleInput, handleStart}) => {
  return (
    <div className="input_timers flex flex-col gap-5">
      <div className="flex gap-3 ">
        <input
          onChange={handleInput}
          id="hr"
          className="border-2 text-center font-bold p-2"
          type="text"
          placeholder="HH"
        />
        <input
          onChange={handleInput}
          id="min"
          className="border-2 text-center font-bold p-2"
          type="text"
          placeholder="MM"
        />
        <input
          onChange={handleInput}
          id="sec"
          className="sec border-2 text-center font-bold p-2"
          type="text"
          placeholder="SS"
        />
      </div>

      <button
        onClick={handleStart}
        className="bg-purple-500 self-center py-2 px-6 rounded-2xl font-bold cursor-pointer"
      >
        Start
      </button>
    </div>
  );
}

export default InputTimer

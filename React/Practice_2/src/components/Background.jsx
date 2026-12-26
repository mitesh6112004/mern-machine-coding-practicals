// import React from 'react'

const Background = () => {
  return (
    <>
      <div className='fixed w-full h-full z-2'>
        <div className="w-full absolute top-[5%] flex justify-center py-10 text-xl font-semibold text-zinc-600">
          Documents.
        </div>
        <h1 className="absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] text-[13vw] leading-none tracking-tighter font-semibold text-zinc-900">
          Docs.
        </h1>
      </div>
    </>
  );
}

export default Background

// import React from 'react'
import { useRef } from "react";
import Card from "./Card";


const Foreground = () => {

    const ref = useRef(null);

    const data = [
      {
        desc: "Hello, How are you ? Are you good ? How's your day?",
        filesize: ".9mb",
        close: false,
        tag: {
          isOpen: true,
          tagTitle: "Download Now",
          tagColor: "green",
        },
      },
      {
        desc: "Hello, How are you ? Are you good ? How's your day?",
        filesize: ".9mb",
        close: true,
        tag: {
          isOpen: true,
          tagTitle: "Download Now",
          tagColor: "blue",
        },
      },
      {
        desc: "Hello, How are you ? Are you good ? How's your day?",
        filesize: ".9mb",
        close: false,
        tag: {
          isOpen: false,
          tagTitle: "Download Now",
          tagColor: "green",
        },
      }
    ];

  return (
    <div ref={ref} className="fixed w-full h-full top-0 left-0 z-3 flex gap-10 p-5 flex-wrap">
      {data.map((item) => (
        <Card data={item} ref={ref} />
      ))}
    </div>
  );
}

export default Foreground

import React, { useState } from "react";

const Counter = () => {
  let [count, setCount] = useState(0);
  console.log("Counter ", count);

  return (
    <div>
      <h1>Count - {count}</h1>
      <button
        className="rounded-full bg-purple-600 py-3 px-6 text-[wheat] text-xl"
        onClick={() => {
          setCount((prev) => prev + 1);
          setCount((prev) => prev + 1);
          setCount((prev) => prev + 1);
        }}
      >
        Increment
      </button>
    </div>
  );
};

export default Counter;

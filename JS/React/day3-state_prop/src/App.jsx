import React, { useState } from "react";
import Contact from "./Contact";
// import three, { one, two, four } from "./Test";

const App = () => {
  let [count, setCount] = useState(0);

  console.log("render ", count);

  return (
    <div>
      <h1>Count is {count}</h1>
      <button
        onClick={() => {
          setCount(++count);
          console.log(count);
        }}
      >
        {" "}
        Increment
      </button>
    </div>
  );
};

export default App;

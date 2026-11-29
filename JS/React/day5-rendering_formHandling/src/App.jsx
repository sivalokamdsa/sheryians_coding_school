import React, { useState } from "react";
import Header from "./Header";

const App = () => {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: "Ram" });
  // let [user, setUser] = useState(0);

  const handleCount = () => {
    setCount(count + 1);
  };

  const handleUser = () => {
    user.name = "Shyam";
  };
  return (
    <div className="bg-[antiquewhite] h-[100vh]   text-[wheat] text-2xl font-semibold font-2xl">
      <Header />
      <div className="pt-20"></div>
      <div className="bg-[lightseagreen]  flex  items-center p-4 gap-30">
        <div className="flex flex-col">
          <p>Counter - {count}</p>
          <button onClick={handleCount}>Increment</button>
        </div>
        <div className="flex flex-col">
          <p>User - {user.name}</p>
          <button onClick={handleUser}>ChangeUser</button>
        </div>
      </div>
    </div>
  );
};

export default App;

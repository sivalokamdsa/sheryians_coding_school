import React, { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import UsersCard from "./components/UsersCard";

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [users, setUsers] = useState([]);
  console.log("users", users);

  return (
    // <div className="bg-gray-500 flex flex-col h-screen justify-center items-center">
    <div className="h-screen bg-[#faebd7] pt-8">
      <div className=" flex justify-center items-center">
        {toggle ? (
          <Login setToggle={setToggle} />
        ) : (
          <Register setUsers={setUsers} setToggle={setToggle} />
        )}
      </div>
      <div className="flex gap-4 p-4">
        {users.map((item) => {
          return <UsersCard user={item} />;
        })}
      </div>
    </div>
  );
};

export default App;

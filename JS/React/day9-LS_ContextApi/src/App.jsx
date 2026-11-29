import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Usercard from "./components/Usercard";
import Form from "./components/Form";

const App = () => {
  const [toggle, setToggle] = useState(true);
  // const [users, setUsers] = useState(() => {
  //   return JSON.parse(localStorage.getItem("users"));
  // });

  const [users, setUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("users")) || [];
  });
  const delUser = (id) => {
    console.log("id -> ", id);
    const filteredUsers = users.filter((user, index) => index !== id);
    setUsers(filteredUsers);
    localStorage.setItem("users", JSON.stringify(filteredUsers));
  };
  return (
    <div className="p-3 h-screen flex flex-col gap-4">
      <Navbar setToggle={setToggle} />

      {toggle ? (
        <div className="flex flex-wrap gap-4">
          {users.map((elem, index) => {
            return (
              <Usercard
                key={index}
                user={elem}
                delUser={delUser}
                index={index}
                setToggle={setToggle}
              />
            );
          })}
        </div>
      ) : (
        <div className="flex  justify-center h-[70%] items-center">
          <Form setUsers={setUsers} setToggle={setToggle} users={users} />
        </div>
      )}
    </div>
  );
};

export default App;

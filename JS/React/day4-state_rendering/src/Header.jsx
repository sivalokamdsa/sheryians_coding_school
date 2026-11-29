import React from "react";

const Header = () => {
  return (
    <div className="flex gap-20 bg-[purple] text-white items-center justify-between px-20 fixed w-full h-20  ">
      <h1 className="text-4xl">React App</h1>

      <div className="flex gap-20 p-4">
        <p>Home</p>
        <p>Contact</p>
        <p>About</p>
      </div>
      <div id="dummy"></div>
    </div>
  );
};

export default Header;

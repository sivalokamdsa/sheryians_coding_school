import React from "react";

const UsersCard = ({ user }) => {
  console.log("In UsersCard => ", user);

  return (
    <div className="flex flex-col gap-4 w-90 bg-white h-90 rounded border border-2">
      <div className="h-60 w-full">
        <img className="h-full w-full" src={user.image} alt="user" />
      </div>
      <div className="flex flex-col gap-4 p-2">
        <h1 className="text-2xl">{user.name}</h1>
        <p>{user.email}</p>
      </div>
    </div>
  );
};

export default UsersCard;

import React from "react";
import Form from "./components/Form";
import RHF from "./components/RHF";

const App = () => {
  return (
    <div className="bg-gray-300 flex flex-col h-[100vh] w-full p-2">
      <h1 className="px-2 py-4 text-[antiquewhite] mb-4 bg-[lightseagreen] text-2xl">
        Please fillout the form
      </h1>
      {/* <Form /> */}
      <RHF />
    </div>
  );
};

export default App;

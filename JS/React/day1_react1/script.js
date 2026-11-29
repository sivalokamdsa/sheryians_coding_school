import React from "react";

let realDOMele = document.querySelector("#root");
const h1 = React.createElement(
  "h1",
  { className: "box" },
  "Hello this is from React",
);
ReactDOM.createRoot(realDOMele).render(h1);

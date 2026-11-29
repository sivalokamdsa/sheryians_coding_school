console.log(React);

const h1 = document.createElement("h1");
h1.textContent = "Hello";

document.body.append(h1);

const rh1 = React.createElement(
  "h1",
  { className: "box" },
  React.createElement("span", {}, "I am under H1"),
);
console.log(rh1);

const realDomElem = document.querySelector("#root");

const rootOfReact = ReactDOM.createRoot(realDomElem);
rootOfReact.render(rh1);

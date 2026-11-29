import About from "./About";
const App = () => {
  return (
    <div>
      <h1>Hello</h1>
      <h2>Bye</h2>
      <h3>Comeback again</h3>
      <About name="About" element={<h1>Hello from H1</h1>}>
        <p>This is paragraph</p>
      </About>
    </div>
  );
};

export default App;

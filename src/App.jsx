import React, { useState } from "react";
import "./App.css";

function App() {
  // State for counter
  const [count, setCount] = useState(0);

  // Handler functions
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="app-container">
      <h1>Simple Counter App</h1>
      <p className="count-display">Current Count: {count}</p>
      <div className="button-group">
        <button className="btn" onClick={increment}>Increment</button>
        <button className="btn" onClick={decrement}>Decrement</button>
        <button className="btn reset-btn" onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default App;

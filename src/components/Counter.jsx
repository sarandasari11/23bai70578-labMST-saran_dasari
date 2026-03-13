import { useState } from 'react';
import './Counter.css';

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="counter-container">
      <h1>Counter App</h1>
      <div className="counter-display">{count}</div>
      <div className="counter-buttons">
        <button className="btn btn-decrement" onClick={decrement}>
          − Decrement
        </button>
        <button className="btn btn-reset" onClick={reset}>
          Reset
        </button>
        <button className="btn btn-increment" onClick={increment}>
          + Increment
        </button>
      </div>
    </div>
  );
}

export default Counter;

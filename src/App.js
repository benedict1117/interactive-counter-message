import { useState } from "react";
import "./index.css";

export default function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const getColor = () => {
    if (count < 0) return "#ef4444";
    if (count >= 5) return "#16a34a";
    return "#5851b3";
  };

  return (
    <div className="page">
      <div className="card">

        <h1 className="title">Counter App</h1>
        <h1 className="title">By: John Benedict</h1>
        
        <div className="count-display" style={{ color: getColor() }}>
          {count}
        </div>

        {count >= 5 && (
          <p className="goal-text">🎉 Goal Reached!</p>
        )}

        <div className="button-row">
          <button onClick={() => setCount(count - 1)}>Decrease</button>
          <button onClick={() => setCount(0)}>Reset</button>
          <button onClick={() => setCount(count + 1)}>Increase</button>
        </div>

        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        {message && <p className="message-display">{message}</p>}

      </div>
    </div>
  );
}
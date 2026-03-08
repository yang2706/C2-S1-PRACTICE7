import React, { useState } from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */

  /* You will need some function to handle the key pressed and button events */
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [sum, setSum] = useState("");
  const [error, setError] = useState(false);
  
  function onA(event) {
    setA(event.target.value);
  }

  function onB(event) {
    setB(event.target.value);
  }

  function comPute() {
    const numA = Number(a);
    const numB = Number(b);
    
    if (!a && !b) {
      setSum("Please input A & B!");
      setError(true);
      return;
    }
    if (!a) {
      setSum("Please input A!");
      setError(true);
      return;
    }
    if (!b) {
      setSum("Please input B!");
      setError(true);
      return;
    }

    if (isNaN(numA) || isNaN(numB)) {
      setSum("A and B shall be number!");
      setError(true);
    } else {
      setSum(numA + numB);
      setError(false);
    }
  }


  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input value={sum} disabled style={{ color: error ? "red" : "black" }} />
      <button onClick={comPute}>Compute</button>
    </main>
  );
}

export default App;

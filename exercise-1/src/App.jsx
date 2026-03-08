import React, { useState } from "react";
function App() {
  /* You will need to use a boolean state to manage the weather */
  const [click, setClick] = useState(true);

  function onSunClick() {
    // Complete this code when we click on Sunny Time
    setClick(true);
  }

  function onRainClick() {
    // Complete this code when we click on Sunny Time
    setClick(false);
  }

  function getTitle() {
    // This function manage the H1 text, depending on the weather
    
    return click ? "Sun time!" : "Rain Time!";
  }

  function getBackgroundColor() {
    // This function manage the main class value, depending on the weather
    return click ? "sunny" : "rainy";
  }

  return (
    <main className={getBackgroundColor()}>
      <h1>{getTitle()}</h1>
      <button onClick={onSunClick}>Sunny Time</button>
      <button onClick={onRainClick}>Rain Time</button>
    </main>
  );
}

export default App;

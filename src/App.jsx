import { useState } from "react";
import "./App.scss"


function TeleCounter() {
  const [Counter, setCounter] = useState(0)

  return (
    <div className="tele-counter" style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Tele Counter</h1>
      <h2>{Counter}</h2>

      <div className="btn-group">
        <button className="increment" onClick={() => setCounter(Counter + 1)}>+</button>
        <button className="decrement" onClick={() => setCounter(Counter - 1)} disabled={Counter === 0}>-</button>
        <button className="reset" onClick={() => setCounter(0)}>Reset</button>
      </div>

      <p>Regards: NAVEED AIJAZ</p>

    </div>
  )
}

export default TeleCounter
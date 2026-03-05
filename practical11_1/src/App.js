import React from "react";
import ButtonWithEvent from "./components/ButtonWithEvent";
import InputWithEvent from "./components/InputWithEvent";

export default function App() {
  return (
    <div className="container">
      <h1>React Event Handler Demo</h1>

      <ButtonWithEvent />
      <InputWithEvent />
    </div>
  );
}

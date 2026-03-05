import React from "react";

export default function ButtonWithEvent() {
  const handleClick = (id, e) => {
    console.log("Button ID:", id);
    console.log("Event object:", e);
    console.log("Button text:", e.target.innerText);
  };

  return (
    <>
      <h2>Button Event</h2>
      <button onClick={(e) => handleClick(101, e)}>
        Click Me
      </button>
    </>
  );
}

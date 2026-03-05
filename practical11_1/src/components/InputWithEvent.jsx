import React from "react";

export default function InputWithEvent() {
  const handleChange = (e) => {
    console.log("Input value:", e.target.value);
  };

  return (
    <>
      <h2>Input Event</h2>
      <input type="text" placeholder="Type something..." onChange={handleChange} />
    </>
  );
}

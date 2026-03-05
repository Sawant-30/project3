import React, { useState } from "react";
import "./App.css";

function App() {
  const [student, setStudent] = useState({
    name: "",
    className: "",
    rollNo: "",
    marks1: "",
    marks2: "",
    marks3: "",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent({ ...student, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const m1 = parseFloat(student.marks1);
    const m2 = parseFloat(student.marks2);
    const m3 = parseFloat(student.marks3);

    const total = m1 + m2 + m3;
    const average = total / 3;

    const status = m1 < 40 || m2 < 40 || m3 < 40 ? "FAILED" : "PASSED";

    setResult({
      ...student,
      total,
      average,
      status,
    });
  };

  return (
    <div className="App">
      <h1>MCA Student Registration</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name: </label>
          <input
            type="text"
            name="name"
            value={student.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Class: </label>
          <input
            type="text"
            name="className"
            value={student.className}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Roll No: </label>
          <input
            type="text"
            name="rollNo"
            value={student.rollNo}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Marks Subject 1: </label>
          <input
            type="number"
            name="marks1"
            value={student.marks1}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Marks Subject 2: </label>
          <input
            type="number"
            name="marks2"
            value={student.marks2}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Marks Subject 3: </label>
          <input
            type="number"
            name="marks3"
            value={student.marks3}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Submit</button>
      </form>

      {result && (
        <div className="result">
          <h2>Result</h2>
          <p>Name: {result.name}</p>
          <p>Class: {result.className}</p>
          <p>Roll No: {result.rollNo}</p>
          <p>Total Marks: {result.total}</p>
          <p>Average Marks: {result.average.toFixed(2)}</p>
          <p>Status: <strong>{result.status}</strong></p>
        </div>
      )}
    </div>
  );
}

export default App;

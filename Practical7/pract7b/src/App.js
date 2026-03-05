import React from 'react';
import './App.css'; 


function App() {
  const firstName = "Jane";
  const lastName = "Smith";

  
  const formatName = (first, last) => {
    return `Welcome ${first}, ${last}`;
  };

 
  const welcomeText = formatName(firstName, lastName);

  return (
    <div className="App">
      {}
      <h1>{welcomeText}</h1>
    </div>
  );
}

export default App;

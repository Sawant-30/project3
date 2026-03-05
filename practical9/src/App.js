// src/App.js
import React from 'react';
import person from './name';
import { age, birth_country } from './info';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Person Information</h1>
      <p><strong>Name:</strong> {person.name}</p>
      <p><strong>Age:</strong> {age}</p>
      <p><strong>Birth Country:</strong> {birth_country}</p>
    </div>
  );
}

export default App;

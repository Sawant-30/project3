import React, { useState } from 'react';
import './App.css';

const TodoApp = () => {
  // State for the list of todos and the current input value
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  // Handle adding a new todo
  const addTodo = () => {
    if (input.trim()) {
      const newTodo = {
        id: Date.now(),
        text: input,
        completed: false,
      };
      setTodos([...todos, newTodo]);
      setInput(''); // Clear input field
    }
  };

  // Handle deleting a todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Handle toggling the completed state of a todo
  const toggleTodoCompletion = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Handle input change
  const handleInputChange = (event) => {
    setInput(event.target.value);
  };

  return (
    <div className="todo-app">
      <h1>React Todo App</h1>
     
      <div className="todo-input">
        <input
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder="Add a new todo"
        />
        <button onClick={addTodo}>Add Todo</button>
      </div>

      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <span
              onClick={() => toggleTodoCompletion(todo.id)}
              className="todo-text"
            >
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)} className="delete-btn">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoApp;
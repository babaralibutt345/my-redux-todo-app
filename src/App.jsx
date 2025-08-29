import React from 'react';
import AddTodoForm from '../src/feature/todos/AddTodoForm';
import TodoList from '../src/feature/todos/TodoList';
import Footer from '../src/feature/todos/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Redux Toolkit Todo App</h1>
      <div className="todo-container">
        <AddTodoForm />
        <TodoList />
        <Footer />
      </div>
    </div>
  );
}

export default App;
'use client'; // Required for client-side hooks

import React, { useEffect } from 'react';
import { useTodos } from '../hooks/useTodos';
import TodoItem from '../components/TodoItem';

// Main page component
const HomePage: React.FC = () => {
  const { todos, setTodos, toggleTodo } = useTodos(); // Access Zustand store

  // Fetch todos from JSONPlaceholder on mount
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/todos'); // Fetch data
        const data = await res.json(); // Parse JSON
        setTodos(data.slice(0, 10)); // Set first 10 todos
      } catch (error) {
        console.error('Failed to fetch todos:', error); // Handle error
      }
    };

    fetchTodos(); // Call fetch function
  }, [setTodos]); // Run only once

  return (
    <main style={{ padding: '2rem' }}>
      <h1>📝 Todos from JSONPlaceholder</h1>

      {/* Render list of todos */}
      <ul>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} />
        ))}
      </ul>
    </main>
  );
};

export default HomePage;

'use client'; // Required for client-side interactivity

import { Todo } from '@/types/todo';
import React from 'react';


interface Props {
  todo: Todo;               // Todo item to render
  onToggle: (id: number) => void; // Toggle handler
}

// Component to render a single todo item
const TodoItem: React.FC<Props> = ({ todo, onToggle }) => {
  return (
    <li
      onClick={() => onToggle(todo.id)} // Toggle on click
      style={{
        cursor: 'pointer',
        textDecoration: todo.completed ? 'line-through' : 'none', // Strike-through if completed
        marginBottom: '0.5rem',
      }}
    >
      {todo.title} {/* Display todo title */}
    </li>
  );
};

export default TodoItem;

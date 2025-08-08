import { useTodoStore } from '../store/todoStore';

// Custom hook to access Zustand store
export const useTodos = () => {
  const todos = useTodoStore((state) => state.todos);         // Get todos
  const setTodos = useTodoStore((state) => state.setTodos);   // Set todos
  const toggleTodo = useTodoStore((state) => state.toggleTodo); // Toggle

  return { todos, setTodos, toggleTodo }; // Return all actions
};

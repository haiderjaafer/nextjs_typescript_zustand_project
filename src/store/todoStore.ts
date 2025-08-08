import { Todo } from '@/types/todo';
import { create } from 'zustand';


// Define the shape of the Zustand store
interface TodoStore {
  todos: Todo[];                          // Array of todos
  setTodos: (todos: Todo[]) => void;     // Function to set todos from API
  toggleTodo: (id: number) => void;      // Function to toggle completion
}

// Create Zustand store
export const useTodoStore = create<TodoStore>((set) => ({
  todos: [], // Initial empty array

  // Set todos from fetched data
  setTodos: (todos) => set({ todos }),

  // Toggle completion status of a todo
  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    })),
}));

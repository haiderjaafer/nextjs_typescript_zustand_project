// Define the structure of a Todo item
export interface Todo {
  userId: number;     // ID of the user who owns the todo
  id: number;         // Unique ID of the todo
  title: string;      // Text content of the todo
  completed: boolean; // Whether the todo is completed
}

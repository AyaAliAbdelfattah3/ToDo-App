import { useState } from "react";
import TodoList from "./components/TodoList";
import Todo from "./components/Todo";
import "./App.css";


import { v4 as uuidv4 } from "uuid";

import { ToastProvider } from "./contexts/ToastContext";
import TodosProvider from "../src/contexts/TodosContext"

const inittodos = [
  {
    id: uuidv4(),
    title: "jjjkjkkjk",
    description: "jhhjhjhjhjhjhj",
    isCompleted: "false",
  },
  {
    id: uuidv4(),
    title: "jjjkjkkjk",
    description: "jhhjhjhjhjhjhj",
    isCompleted: "false",
  },
  {
    id: uuidv4(),
    title: "jjjkjkkjk",
    description: "jhhjhjhjhjhjhj",
    isCompleted: "false",
  },
];

const App = () => {
  const [todos, setTodos] = useState(inittodos);

  return (
    <TodosProvider>
      <ToastProvider>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "pink",
            height: "100vh",
          }}
        >
            <TodoList />

        </div>
      </ToastProvider>
    </TodosProvider>
  );
};

export default App;

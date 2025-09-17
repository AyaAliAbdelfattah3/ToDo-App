import { createContext, useContext, useReducer } from "react";
import TodoReducer from "../reducres/TodoReducer";

export  const TodosContext = createContext([]);

const TodosProvider = ({ children }) => {
  const [todos, todosDispatch ] = useReducer(TodoReducer , []);
  return (
    <TodosContext.Provider value={{ todos: todos, dispatch: todosDispatch }}>
      {children}
    </TodosContext.Provider>
  );
};

export const useTodos = () =>{
  return useContext(TodosContext)

}
export default TodosProvider;

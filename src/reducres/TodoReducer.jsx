import { v4 as uuidv4 } from "uuid";

// reducer meaning a function

export default function reducer(currentTodos, action) {
  switch (action.type) {
    case "added": {
      const newTodo = {
        id: uuidv4(),
        title: action.payload.title,
        description: "",
        isCompleted: false,
      };
      const updateTodos = [...currentTodos, newTodo];
      localStorage.setItem("Todos", JSON.stringify(updateTodos));

      return updateTodos;
    }

    case "deleted": {
      const updatedTodos = currentTodos.filter((t) => {
        return t.id !== action.payload.id;
      });
      localStorage.setItem("Todos", JSON.stringify(updatedTodos));

      return updatedTodos;
    }

    case "updated": {
      const updatedTodos = currentTodos.map((t) => {
        if (t.id === action.payload.id) {
          return {
            ...t,
            title: action.payload.title,
            description: action.payload.description,
          };
        } else {
          return t;
        }
      });

      localStorage.setItem("Todos", JSON.stringify(updatedTodos));

      return updatedTodos;
    }
    case "get":{
  const storageTodos = JSON.parse(
    localStorage.getItem("Todos") || "[]"
  )
  return storageTodos
    }

   case "toggleCompleted" :{
     const updatedTodos = currentTodos.map((t) => {
      if (t.id == action.payload.id) {
        const updatedTodo = {
          ...t , isCompleted: !t.isCompleted
        }
        return updatedTodo
       
      }
      return t;
    });
        localStorage.setItem("Todos", JSON.stringify(updatedTodos));
    return updatedTodos;
   }







    default: {
      throw Error("unknown action" + action.type);
    }
  }

  //new state
  return [];
}

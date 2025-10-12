import { createContext, useState } from "react";
import { getUserData, getTodoData } from "../common";

export const TodoUserContext = createContext(null);

async function getAsyncData() {
  const [userData, todoData] = await Promise.all([getUserData(), getTodoData()]);
  const combinedData = [...userData, ...todoData];
  combinedData.sort(() => Math.random() - 0.5);
  return combinedData;
}

const combinedData = await getAsyncData();

export const TodoUserContextProvider = (props) => {
  const [todoUserContext, setTodoUserContext] = useState(combinedData);

  return (
    <TodoUserContext.Provider value={{ todoUserContext, setTodoUserContext }}>
      {props.children}
    </TodoUserContext.Provider>
  );
};

import { useState } from "react";
import { getTodoData, handleChange } from "../../common"  
import { TodoItem } from "./TodoItem" 

const todoData = await getTodoData();

const Todo = (()=> {
    const [todos, setTodos] = useState(todoData);

    return(
        <>
            {
               todos && todos.map((todo) =>
                <TodoItem key={todo.id} todo={todo} onComplete={() => setTodos(handleChange(todo.id, todo.isCompleted, todos))} />
               )
            }
        </>
    )
})

export default Todo;
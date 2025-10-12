import { useContext } from "react";
import { TodoUserContext } from "../../store/todoUserContext";
import { handleChange } from "../../common"  
import { TodoItem } from "./TodoItem" 

const Todo = (()=> {
    const todoUserState = useContext(TodoUserContext);

    return(
        <>
            {
               todoUserState && todoUserState.todoUserContext.map((todo) =>
                <TodoItem key={todo.id} todo={todo} onComplete={() => todoUserState.setTodoUserContext(handleChange(todo.id, todo.isCompleted, todoUserState.todoUserContext))} />
               )
            }
        </>
    )
})

export default Todo;
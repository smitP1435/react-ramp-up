import { useContext } from 'react';
import { TodoUserContext } from '../../store/todoUserContext.jsx';
import { handleChange } from '../../common.jsx';
import { UserItem } from '../users/UserItem.jsx';
import { TodoItem } from '../todos/TodoItem.jsx';

const TodoAndUser = () => {
    const todoUserState = useContext(TodoUserContext);

    return (
        <div>
            {
                todoUserState && todoUserState.todoUserContext.map(item => (
                    item.type === 'user' ? (
                        <UserItem key={`user-${item.id}`} user={item} onChange={(isActive) => todoUserState.setTodoUserContext(handleChange(item.id, isActive, todoUserState.todoUserContext))} />
                    ): (
                        <TodoItem key={`todo-${item.id}`} todo={item} onComplete={() => todoUserState.setTodoUserContext(handleChange(item.id, item.isCompleted, todoUserState.todoUserContext))} />
                    )
                ))
            }
        </div>
    );
};

export default TodoAndUser;
import { useContext } from 'react';
import { UserItem } from './UserItem.jsx';
import { TodoUserContext } from '../../store/todoUserContext.jsx';
import { handleChange } from '../../common.jsx';

const User = () => {
    const todoUserState = useContext(TodoUserContext);

    return (
        <div>
            {todoUserState && todoUserState.todoUserContext.map((item) =>
                {
                    if(item.type === 'user'){
                       return <UserItem key={item.id} user={item} onChange={() => todoUserState.setTodoUserContext(handleChange(item.id, item.isActive, todoUserState.todoUserContext))}  />
                    }
                }
            )}
        </div>
    );
}

export default User;
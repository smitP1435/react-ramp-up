import { useState } from 'react';
import { getUserData, getTodoData, handleChange } from '../../common.jsx';
import { UserItem } from '../users/UserItem.jsx';
import { TodoItem } from '../todos/TodoItem.jsx';

const fetchData = async () => {
    const [userData, todoData] = await Promise.all([getUserData(), getTodoData()]);
    return { userData, todoData };
};

const { userData, todoData } = await fetchData();
const combinedData = [...userData, ...todoData];
combinedData.sort(() => Math.random() - 0.5);

const TodoAndUser = () => {
    const [data, setData] = useState(combinedData);

    return (
        <div>
            {
                data.map(item => (
                    item.type === 'user' ? (
                        <UserItem key={`user-${item.id}`} user={item} onChange={(isActive) => setData(handleChange(item.id, isActive, data))} />
                    ): (
                        <TodoItem key={`todo-${item.id}`} todo={item} onComplete={() => setData(handleChange(item.id, item.isCompleted, data))} />
                    )
                ))
            }
        </div>
    );
};

export default TodoAndUser;
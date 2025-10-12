export const getUserData = async () => {
    const userData = await fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(data => data.map(user => ({ ...user, isActive: true, type: 'user' })))
        .catch(error => console.error('Error fetching user data:', error));
    return userData;
};

export const getTodoData = async () => {
    const todo = await fetch('https://jsonplaceholder.typicode.com/todos')
        .then(response => response.json())
        .then(data => data.map(todo => ({ ...todo, isCompleted: false, type: 'todo' })))
        .catch(error => console.log('Error fetching todo data.', error))
    return todo;
};

export function handleChange(id, task, data) {
    const updatedData = data.map(item => {
        if (item.id === id && item.type === 'user') {
            return { ...item, isActive: !task };
        }else if (item.id === id && item.type === 'todo') {
            return { ...item, isCompleted: true };
        }
        return item;
    });

    return updatedData;
}
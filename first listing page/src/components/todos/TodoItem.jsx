export const TodoItem = (({ todo, onComplete})=> {
    return(
        <>
            <div style={{
                    border: '1px solid black',
                    margin: '10px',
                    padding: '10px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    textDecorationLine: todo.isCompleted ? 'line-through' : 'none',
                    textDecorationColor: todo.isCompleted ? 'green' : 'black'
                }}>
                <div>
                    <h2>{todo.title}</h2>
                    <p><strong>User:</strong> {todo.userId}</p>
                    <p><strong>Completed:</strong> {todo.isCompleted ? 'Yes' : 'No'}</p>
                </div>
                <div>
                    {
                        !todo.isCompleted && (
                            <button onClick={onComplete}>
                                Complete Todo
                            </button>
                        ) || <span style={{color: 'green', fontWeight: 'bold'}}>Completed</span>
                    }
                </div>
            </div>
        </>
    )
})
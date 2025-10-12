export const UserItem = ({ user, onChange }) => {
    return (
        <>
            <div 
                style={{ 
                    border: '1px solid black',
                    margin: '10px',
                    padding: '10px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    backgroundColor: user.isActive ? '#d4edda' : '#f8d7da'
                }}>
                <div>
                    <h2>{user.name}</h2>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Phone:</strong> {user.phone}</p>
                    <p><strong>Website:</strong> {user.website}</p>
                </div>
                <div>
                    {user.isActive ? (
                        <button 
                            style={{ backgroundColor: 'green', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '5px' }}
                            onClick={() => onChange(true)}
                            >
                            Deactivate User
                        </button>
                    ) : (
                        <button 
                            style={{ backgroundColor: 'red', color: 'white', padding: '5px 10px', border: 'none', borderRadius: '5px' }}
                            onClick={() => onChange(false)}
                            >
                            Activate User
                        </button>
                    )}
                </div>
            </div>
        </>
    );
}
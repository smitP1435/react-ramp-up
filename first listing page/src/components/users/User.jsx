import { useState } from 'react';
import { getUserData, handleChange } from '../../common.jsx';
import { UserItem } from './UserItem.jsx';

const userData = await getUserData();

const User = () => {
    const [users, setUsers] = useState(userData);
    
    return (
        <div>
            {users && users.map((u) =>
                <UserItem key={u.id} user={u} onChange={() => setUsers(handleChange(u.id, u.isActive, users))} />
            )}
        </div>
    );
}

export default User;
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={{ display: 'flex', alignItems: 'center', padding: '10px', backgroundColor: '#f0f0f0', gap:'20px' }}>
        <h3>
            <Link to="/">Home</Link>
        </h3>
        <h3>
            <Link to="/user">User</Link>
        </h3>
        <h3>
            <Link to="/todo">Todo</Link>
        </h3>
        <h3>
            <Link to="/todoAndUser">TodoUser</Link>
        </h3>
    </header>
  );
}
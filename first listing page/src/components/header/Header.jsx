export default function Header() {
  return (
    <header style={{ display: 'flex', alignItems: 'center', padding: '10px', backgroundColor: '#f0f0f0', gap:'20px' }}>
        <h3>
            <a href="/">Home</a>
        </h3>
        <h3>
            <a href="/user">Users</a>
        </h3>
        <h3>
            <a href="/todo">Todo</a>
        </h3>
        <h3>
            <a href="/todoAndUser">Todo & User</a>
        </h3>
    </header>
  );
}
import { Routes, Route } from 'react-router-dom'
import Header from "./components/header/Header";
import User from './components/users/User.jsx';
import Todo from './components/todos/Todo.jsx'
import TodoAndUser from './components/todoAndUser/TodoAndUser.jsx';
import { TodoUserContextProvider } from './store/todoUserContext.jsx';

function App() {
  return (
    <>
      <Header />
      <TodoUserContextProvider>
        <Routes>
          <Route path="/user" element={<User />} />
          <Route path="/todo" element={<Todo />} />
          <Route path="/todoAndUser" element={<TodoAndUser />} />
        </Routes>
      </TodoUserContextProvider>
    </>
  );
}
export default App;

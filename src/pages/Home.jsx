import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import TodoList from '../components/TodoList';
import { Button } from 'antd';

export default function Home() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <div style={{ maxWidth: 640, margin: '30px auto' }}>
      <h1>Welcome, {user?.email}</h1>
      <Button onClick={() => dispatch(logout())}>Logout</Button>
      <TodoList />
    </div>
  );
}

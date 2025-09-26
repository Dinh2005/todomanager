import { useDispatch } from 'react-redux';
import { toggleTodo, removeTodo } from '../store/todoSlice';
import { Checkbox, Button } from 'antd';

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();

  return (
    <li
      style={{
        padding: 10,
        border: '1px solid #ddd',
        borderRadius: 6,
        marginBottom: 8,
        background: todo.completed ? '#f6ffed' : '#fff',
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <Checkbox
        checked={todo.completed}
        onChange={() => dispatch(toggleTodo(todo.id))}
      >
        <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
          {todo.text}
        </span>
      </Checkbox>
      <Button danger onClick={() => dispatch(removeTodo(todo.id))}>
        Delete
      </Button>
    </li>
  );
}

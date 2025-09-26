import { useDispatch, useSelector } from 'react-redux';
import { addTodo } from '../store/todoSlice';
import TodoItem from './TodoItem';
import { Input, Button } from 'antd';
import { useState } from 'react';

export default function TodoList() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addTodo(text));
      setText('');
    }
  };

  return (
    <div style={{ marginTop: 20 }}>
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo"
        onPressEnter={handleAdd}
      />
      <Button type="primary" onClick={handleAdd} style={{ marginTop: 10 }}>
        Add
      </Button>
      <ul style={{ marginTop: 20, padding: 0, listStyle: 'none' }}>
        {todos.map((t) => (
          <TodoItem key={t.id} todo={t} />
        ))}
      </ul>
    </div>
  );
}

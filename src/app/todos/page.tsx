'use client'

import { useState, useEffect } from 'react';

export default function TodosPage() {
  const [todos, setTodos] = useState<{ id: number; title: string; done: boolean }[]>([]);
  const [newTitle, setNewTitle]= useState('');

  const fetchTodos = async () => {
    const res = await fetch('/api/todos/')
    const data = await res.json();
    setTodos(data);
  }

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    await fetch('/api/todos/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle }),
    });
    setNewTitle('');
    fetchTodos();
  }

  const toggleDone = async (id: number, done: boolean) => {
    await fetch(`/api/todos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !done }),
    });
    fetchTodos();
  }

  const deleteTodo = async (id: number) => {
    await fetch(`/api/todos/${id}`, { method: 'DELETE' });
    fetchTodos();
  }

  return (
    <div className='p-4 space-y-4'>
      <h1 className='text-xl font-bold'>Todoリスト</h1>
      <div className='flex'>
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder='新しいTodo'
          className='border px-3 py-2 rounded w-full'
        />
        <button onClick={addTodo} className='bg-blue-500 text-white px-4 py-2 rounded'>
          追加
        </button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className='flex items-center space-x-4 mb-2'>
            <span
              onClick={() => toggleDone(todo.id, todo.done)}
              className={ todo.done ? 'line-through text-gray-400 cursor-pointer' :  'cursor-pointer'}>{todo.title}
            </span>
            <button onClick={() => deleteTodo(todo.id)} className='text-red-500'>
              削除
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
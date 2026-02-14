import React, { useState, useEffect } from 'react';
import './TodoApp.css';

function TodoApp() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('my-todos');
    return savedTodos ? JSON.parse(savedTodos) : [
      { id: 1, text: 'Вивчити useState', done: false },
      { id: 2, text: 'Зрозуміти події в React', done: false },
    ];
  });

  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');


  useEffect(() => {
    localStorage.setItem('my-todos', JSON.stringify(todos));
  }, [todos]);

  const handleAdd = () => {
    if (inputValue.trim() === '') return;
    setTodos([...todos, { id: Date.now(), text: inputValue, done: false }]);
    setInputValue('');
  };

  const handleToggle = (id) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, done: !todo.done } : todo));
  };

  const handleDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.done));
  };

  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, text: editText } : todo));
    setEditId(null);
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.done;
    if (filter === 'completed') return todo.done;
    return true;
  });

  const activeCount = todos.filter(t => !t.done).length;
  const doneCount = todos.filter(t => t.done).length;

  return (
    <div className='todo-container'>
      <div className="todo-stats">
        <span>📌 Активні: {activeCount}</span>
        <span>✅ Виконані: {doneCount}</span>
      </div>

      <div className='input-row'>
        <input
          type='text'
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          placeholder='⌨️ Що потрібно зробити?'
        />
        <button className="add-btn" onClick={handleAdd} disabled={!inputValue.trim()}>
          ➕ Додати
        </button>
      </div>

      <div className="filter-buttons">
        <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>Всі</button>
        <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>Активні</button>
        <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>Виконані</button>
      </div>

      <ul className='todo-list'>
        {filteredTodos.map(todo => (
          <li 
            key={todo.id} 
            className={`${todo.done ? 'done' : ''} ${editId === todo.id ? 'editing' : ''}`}
            onDoubleClick={() => startEdit(todo)}
          >
            {editId === todo.id ? (
              <>
                <input 
                  className="edit-input"
                  value={editText} 
                  onChange={(e) => setEditText(e.target.value)}
                  onBlur={() => saveEdit(todo.id)}
                  onKeyDown={(e) => e.key === 'Enter' && saveEdit(todo.id)}
                  autoFocus
                />
                <button className="save-edit-btn" onClick={() => saveEdit(todo.id)}>
                  💾
                </button>
              </>
            ) : (
              <>
                <input
                  type='checkbox'
                  checked={todo.done}
                  onChange={() => handleToggle(todo.id)}
                />
                <span>{todo.text}</span>
                <button className='delete-btn' onClick={() => handleDelete(todo.id)}>🗑️</button>
              </>
            )}
          </li>
        ))}
      </ul>

      {doneCount > 0 && (
        <button className="clear-btn" onClick={clearCompleted}>
          🧹 Очистити виконані
        </button>
      )}
    </div>
  );
}

export default TodoApp;
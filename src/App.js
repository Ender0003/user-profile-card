import React, { useState } from 'react';
import './App.css';
import ProfileCard from './ProfileCard';
import TodoApp from './TodoApp';

const users = [
  { id: 1, name: 'Анна Коваленко', role: 'Frontend Developer', location: 'Київ', followers: "1,234", following: "567", avatar: 'https://i.pravatar.cc/150?img=1', bio: "✨ Створюю інтерфейси майбутнього" },
  { id: 2, name: 'Олексій Петренко', role: 'UI/UX Designer', location: 'Львів', followers: "890", following: "234", avatar: 'https://i.pravatar.cc/150?img=2' },
  { id: 3, name: 'Марія Бондаренко', role: 'React Developer', location: 'Одеса', followers: "2,100", following: "410", avatar: 'https://i.pravatar.cc/150?img=3', bio: "⚛️ Будую масштабовані SPA" }
];

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [theme, setTheme] = useState('dark'); // Стан теми

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'profiles':
        return (
          <div className="page-container fade-in" key="profiles">
            <div className="page-header">
              <button className="back-btn" onClick={() => setCurrentPage('home')}>⬅ Назад</button>
              <h1 className="page-title">👥 Наша Команда</h1>
            </div>
            <div className="profiles-container">
              {users.map(user => <ProfileCard key={user.id} {...user} />)}
            </div>
          </div>
        );
      case 'todo':
        return (
          <div className="page-container fade-in" key="todo">
            <div className="page-header">
              <button className="back-btn" onClick={() => setCurrentPage('home')}>⬅ Назад</button>
              <h1 className="page-title">📝 Плани та Завдання</h1>
            </div>
            <TodoApp />
          </div>
        );
      default:
        return (
          <div className="home-page fade-in" key="home">
            <h1 className="hero-title">🚀 Мій React</h1>
            <p className="hero-subtitle">Оберіть розділ для роботи:</p>
            <div className="menu-grid">
              <div className="menu-card" onClick={() => setCurrentPage('profiles')}>
                <span className="menu-icon">👥</span>
                <h3>Команда</h3>
              </div>
              <div className="menu-card" onClick={() => setCurrentPage('todo')}>
                <span className="menu-icon">📝</span>
                <h3>To-Do List</h3>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`App-wrapper ${theme}-theme`}>
      <nav className="navbar">
        <div className="logo" onClick={() => setCurrentPage('home')}>DevProject</div>
        <div className="nav-links">
          <span onClick={() => setCurrentPage('home')}>Головна</span>
          <span onClick={() => setCurrentPage('profiles')}>Профілі</span>
          <span onClick={() => setCurrentPage('todo')}>Завдання</span>
          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </nav>
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
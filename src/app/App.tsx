import React, { useState } from 'react';
import logo from './logo.svg';
import AuthForm from '../features/forms/AuthForm/AuthForm';
import './App.css';
import '../localization/i18n';

function App() {
  const [mode, setMode] = useState<'login' | 'register'>('login');

  const handleSwitchMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
  };

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>Попробуйте заполнить форму. Данные будут выведены в консоль.</p>
      </header>

      <main className="app-main">
        <div className="form-container">
          <AuthForm mode={mode} />

          <div className="mode-switcher">
            <button onClick={handleSwitchMode} className="mode-switcher-button">
              Переключиться на {mode === 'login' ? 'регистрацию' : 'вход'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

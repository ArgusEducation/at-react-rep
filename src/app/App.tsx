import React from 'react';
import logo from './logo.svg';
import './App.css';
import { ThemeProvider } from 'src/app/themes/ThemeProvider';
import { LanguageProvider } from 'src/app/lang/LanguageProvide';

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <div className="App">
          <header className="App-header">
            <img src={logo} className="App-logo" alt="logo" />
            <p>Текст писать тут</p>
          </header>
        </div>
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;

import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Update CSS variables dynamically
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.style.setProperty('--bgcolor', '#ffffff');
      root.style.setProperty('--bgcolor2', '#f0f0f0');
      root.style.setProperty('--txtcolor', '#000000');
      root.style.setProperty('--btncolor4', '#F0F0F0');
      root.style.setProperty('--ccbg', '#ffffff');
      root.style.setProperty('--ccnav', '#f5f5f5');
    } else {
      root.style.setProperty('--bgcolor', '#121212');
      root.style.setProperty('--bgcolor2', '#202020');
      root.style.setProperty('--txtcolor', '#DCDCDC');
      root.style.setProperty('--btncolor4', '#333333');
      root.style.setProperty('--ccbg', '#121212');
      root.style.setProperty('--ccnav', '#1A1A1A');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

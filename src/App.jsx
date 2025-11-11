import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeContext } from './ThemeContext';
import { CartProvider } from './cart/CartContext';
import { useState } from 'react';
import './App.css';
import Menu from "./menu/Menu";
import Home from "./home/Home";
import Catalog from "./Catalog/Catalog";
import Cart from "./cart/Cart";
import About from "./about/About";
import Contacts from "./Contacts/Contacts";
import Login from "./Login/Login";

function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(nowtheme => nowtheme === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <CartProvider>
        <div className='app' data-theme={theme}>
          <BrowserRouter>
            <Menu />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/about" element={<About />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </BrowserRouter>
        </div>
      </CartProvider>
    </ThemeContext.Provider>
  );
}

export default App;
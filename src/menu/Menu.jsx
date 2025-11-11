import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../ThemeContext";
import "./Menu.css";

function Menu() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    
    return (
        <nav>
            <div className="nav-container">
                <NavLink to="/" end
                    style={({ isActive }) => ({
                        color: isActive ? "#102E4A" : "#FFF7E6",
                        backgroundColor: isActive ? "#FFF7E6" : "transparent",
                        border: isActive ? "2px solid #FFF7E6" : "2px solid transparent",
                        borderRadius: "25px",
                        padding: "15px 30px",
                        textDecoration: "none",
                        fontWeight: "600",
                        transition: "all 0.3s ease"
                    })}>Главная</NavLink>

                <NavLink to="/catalog"
                    style={({ isActive }) => ({
                        color: isActive ? "#102E4A" : "#FFF7E6",
                        backgroundColor: isActive ? "#FFF7E6" : "transparent",
                        border: isActive ? "2px solid #FFF7E6" : "2px solid transparent",
                        borderRadius: "25px",
                        padding: "15px 30px",
                        textDecoration: "none",
                        fontWeight: "600",
                        transition: "all 0.3s ease"
                    })}>Каталог</NavLink>
                
                <NavLink to="/about"
                    style={({ isActive }) => ({
                        color: isActive ? "#102E4A" : "#FFF7E6",
                        backgroundColor: isActive ? "#FFF7E6" : "transparent",
                        border: isActive ? "2px solid #FFF7E6" : "2px solid transparent",
                        borderRadius: "25px",
                        padding: "15px 30px",
                        textDecoration: "none",
                        fontWeight: "600",
                        transition: "all 0.3s ease"
                    })}>О компании</NavLink>
                
                <NavLink to="/contacts"
                    style={({ isActive }) => ({
                        color: isActive ? "#102E4A" : "#FFF7E6",
                        backgroundColor: isActive ? "#FFF7E6" : "transparent",
                        border: isActive ? "2px solid #FFF7E6" : "2px solid transparent",
                        borderRadius: "25px",
                        padding: "15px 30px",
                        textDecoration: "none",
                        fontWeight: "600",
                        transition: "all 0.3s ease"
                    })}>Контакты</NavLink>

                <NavLink to="/cart"
                    style={({ isActive }) => ({
                        color: isActive ? "#102E4A" : "#FFF7E6",
                        backgroundColor: isActive ? "#FFF7E6" : "transparent",
                        border: isActive ? "2px solid #FFF7E6" : "2px solid transparent",
                        borderRadius: "25px",
                        padding: "15px 30px",
                        textDecoration: "none",
                        fontWeight: "600",
                        transition: "all 0.3s ease",
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    })}>Корзина</NavLink>
                
                <NavLink to="/login"
                    style={({ isActive }) => ({
                        color: isActive ? "#102E4A" : "#FFF7E6",
                        backgroundColor: isActive ? "#FFF7E6" : "transparent",
                        border: isActive ? "2px solid #FFF7E6" : "2px solid transparent",
                        borderRadius: "25px",
                        padding: "15px 30px",
                        textDecoration: "none",
                        fontWeight: "600",
                        transition: "all 0.3s ease"
                    })}>Войти</NavLink>

                <button className="theme" onClick={toggleTheme}>
                    {theme === 'light' ? 'Темная' : 'Светлая'}
                </button>
            </div>
        </nav>
    );
}

export default Menu;
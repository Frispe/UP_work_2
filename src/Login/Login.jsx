import './Login.css';
import Footer from '../Footer/Footer';
import { useNavigate } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();

    const submit = (e) => {
        e.preventDefault();
        navigate('/');
    };

    return (
        <div className="login-page"> 
            <section className="login-content">
                <div className="login-form-cont">
                    <form className="login-form" onSubmit={submit}>
                        <div className="form-group">
                            <label htmlFor="username">Логин:</label>
                            <input type="text" name="username" id="username" placeholder="Введите Ваш логин" required/>
                        </div>
                        <div className="form-group">
                            <label htmlFor="password">Пароль:</label>
                            <input type="password" name="password" id="password" placeholder="Введите Ваш пароль" required/>
                        </div>
                        <button type="submit" className="login-btn">Войти</button>
                    </form>
                </div>
            </section>
            
            <Footer />
        </div>
    );
}

export default Login;
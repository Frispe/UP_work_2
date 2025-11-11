import { Link } from "react-router-dom";
import "./Home.css";
import ProductCard from '../cards/ProductCard';
import revuelto from '../assets/revuelto.jpg';
import R34 from '../assets/R34.jpg';
import red_bull from '../assets/red_bull.jpg';
import supra from '../assets/Supra.jpg';
import Footer from "../Footer/Footer";

function Home() {
    const popularSets = [
        {id: 1, name: "Lamborghini Revuelto", price: 26999, img: revuelto},
        {id: 2, name: "Nissan Skyline R34", price: 24999, img: R34},
        {id: 3, name: "Red Bull Racing RB20 F1", price: 41999, img: red_bull},
        {id: 4, name: "Toyota Supra A80 MK4", price: 10999, img: supra},
    ];

    return (
        <div className="home">
            <div className="home-content">
                <section className="welcome">
                    <h1>Добро пожаловать в Brick City!</h1>
                    <p>У нас вы найдете лучшие наборы Lego для всех возрастов.</p>
                </section>

                <section className="popular-sets">
                    <h2>Популярные наборы</h2>
                    <div className="sets-grid">
                        {popularSets.map(set => (<ProductCard key={set.id} id={set.id} name={set.name} price={set.price} img={set.img}/>))}
                    </div>
                    <Link to="/catalog" className="catalog-link">Смотреть весь каталог</Link>
                </section>
                         
                <section className="about-section">
                    <h2>О доставке</h2>
                    <p>К сожалению, пока ее нет, но вы сможете прийти в наш офис на Нахимовском.<br/> 
                    Точный адрес во вкладке "О нас"</p>
                </section>
            </div>

            <Footer/>
        </div>
    );
}

export default Home;
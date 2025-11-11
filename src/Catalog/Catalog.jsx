import './Catalog.css';
import ProductCard from '../cards/ProductCard';
import Footer from '../Footer/Footer';
import revuelto from '../assets/revuelto.jpg';
import R34 from '../assets/R34.jpg';
import red_bull from '../assets/red_bull.jpg';
import supra from '../assets/Supra.jpg';
import kawasaki from '../assets/Kawasaki.jpg'
import ducati from '../assets/Ducati.jpg'
import corvette from '../assets/Corvette.jpg'
import huracan from '../assets/Huracan.jpg'

function Catalog() {
    const Products = [
        {id: 1, name: "Lamborghini Revuelto", price: 26999, img: revuelto},
        {id: 2, name: "Nissan Skyline R34", price: 24999, img: R34},
        {id: 3, name: "Red Bull Racing RB20 F1", price: 41999, img: red_bull},
        {id: 4, name: "Toyota Supra A80 MK4", price: 10999, img: supra},
        {id: 5, name: "Kawasaki Ninja H2R", price: 13999, img: kawasaki},
        {id: 6, name: "Ducati Panigale V4 S", price: 34999, img: ducati},
        {id: 7, name: "Chevrolet Corvette Stingray", price: 10999, img: corvette},
        {id: 8, name: "Lamborghini Huracan Tecnica", price: 8999, img: huracan},
    ];

    return (
        <div className="catalog-page">
            <section className="catalog-header">
                <h1>Каталог наборов</h1>
            </section>
            
            <section className="catalog-products">
                <div className="products-grid">
                    {Products.map(product => (
                        <ProductCard 
                            key={product.id}
                            id={product.id}
                            name={product.name}
                            price={product.price}
                            img={product.img}
                        />
                    ))}
                </div>
            </section>
            
            <Footer />
        </div>
    );
}

export default Catalog;
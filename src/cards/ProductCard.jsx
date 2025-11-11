import { useContext } from "react";
import { CartContext } from "../cart/CartContext";

function ProductCard({ id, name, price, img }) {
    const { add, items } = useContext(CartContext);
    
    const cartItem = items.find(lego => lego.id === id);
    const kolichestvo = cartItem ? cartItem.kolichestvo : 0;

    return (
        <div className="product-card">
            <img src={img} className="product-image" alt={name} />
            <h2>{name}</h2>
            <div className='card_info'>
                <p>Цена: {price} ₽</p>
                <div className='btn'>
                    <button className='addBtn' onClick={() => add({ id, name, price, img })}>
                        Добавить в корзину
                    </button>
                </div>
                <p>В корзине: {kolichestvo}</p>
            </div>
        </div>
    );
}

export default ProductCard;


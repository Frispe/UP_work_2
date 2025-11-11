import './Cart.css';
import Footer from '../Footer/Footer';
import { useContext } from 'react';
import { CartContext } from './CartContext';

function Cart() {
    const { items: legoSets, del, summa } = useContext(CartContext);

    return (
        <div className="cart-page">
            
            <section className="cart-content">
                {legoSets.length === 0 ? (
                    <div className="empty">
                        <p>Ваша корзина пуста</p>
                    </div>
                ) : (
                    <div className="cart-items">
                        <div className="cart-items-header">
                            <span>Товар</span>
                            <span>Цена</span>
                            <span>Количество</span>
                            <span>Итого</span>
                            
                        </div>
                        {legoSets.map(lego => (
                            <div key={lego.id} className="cart-item">
                                <span className="item-name">{lego.name}</span>
                                <span className="item-price">{lego.price} ₽</span>
                                <span className="item-kolichestvo">{lego.kolichestvo}</span>
                                <span className="item-total">{lego.price * lego.kolichestvo} ₽</span>
                                <button 
                                    className="remove-btn"
                                    onClick={() => del(lego.id)}
                                >Удалить</button>
                            </div>
                        ))}
                        
                        <div className="summa">
                            <div className="total-summa">
                                <strong>Общая сумма: {summa()} ₽</strong>
                            </div>
                        </div>
                    </div>
                )}
            </section>
            
            <Footer />
        </div>
    );
}

export default Cart;
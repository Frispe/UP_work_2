import { useState } from 'react';

export const cartHook = () => {
    const [legoSets, setLegoSets] = useState([]);

    const summa = () => {
        return legoSets.reduce((total, lego) => {return total + (lego.price * lego.kolichestvo);}, 0);
    };

    const del = (legoId) => {
        setLegoSets(current => {
            return current.map(lego => {
                        if (lego.id === legoId) {
                            return { ...lego, kolichestvo: lego.kolichestvo - 1 };
                        }
                        return lego;}).filter(lego => lego.kolichestvo > 0);
        });
    };
    
    const add = (product) => {
        setLegoSets(current => {
            const foundProduct = current.find(lego => lego.id === product.id);
            if (foundProduct) {
                return current.map(lego =>lego.id === product.id ? { ...lego, kolichestvo: lego.kolichestvo + 1 } : lego);
            }
            return [...current, { ...product, kolichestvo: 1 }];
        });
    };

    
    return {items: legoSets, add, del, summa};
};


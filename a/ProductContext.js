import React, { createContext, useContext, useState } from 'react';

const ProductContext = createContext();

export function ProductProvider({ children }) {
    const [products, setProducts] = useState({
        Cleansers: [],
        Moisturizers: [],
        Serums: [],
        Bodycare: [],
        Fragrance: [],
    });

    // Function to add a product to a specific category
    const addProductToCategory = (category, product) => {
        setProducts((prev) => ({
            ...prev,
            [category]: [...(prev[category] || []), product],
        }));
    };
    

    const removeProductFromCategory = (category, productName) => {
        setProducts((prev) => ({
            ...prev,
            [category]: prev[category]?.filter((product) => product.name !== productName),
        }));
    };
    

    return (
        <ProductContext.Provider value={{ products, addProductToCategory, removeProductFromCategory }}>
            {children}
        </ProductContext.Provider>
    );
}

export const useProductContext = () => useContext(ProductContext);

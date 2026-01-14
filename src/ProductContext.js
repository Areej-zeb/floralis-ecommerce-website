import React, { createContext, useContext, useState, useEffect } from 'react';
import { productsAPI } from './services/api';

const ProductContext = createContext();

export function ProductProvider({ children }) {
    const [products, setProducts] = useState({
        Cleansers: [],
        Moisturizers: [],
        Serums: [],
        Bodycare: [],
        Eyes: [],
        Face: [],
        Lips: [],
        Fragrance: [],
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch products from backend on mount
    useEffect(() => {
        fetchAllProducts();
    }, []);

    const fetchAllProducts = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await productsAPI.getAll();
            
            // Organize products by category
            const organizedProducts = {
                Cleansers: [],
                Moisturizers: [],
                Serums: [],
                Bodycare: [],
                Eyes: [],
                Face: [],
                Lips: [],
                Fragrance: [],
            };

            data.forEach(product => {
                if (organizedProducts[product.category]) {
                    organizedProducts[product.category].push(product);
                }
            });

            setProducts(organizedProducts);
        } catch (err) {
            setError(err.message);
            console.error('Error fetching products:', err);
        } finally {
            setLoading(false);
        }
    };

    // Function to add a product to a specific category
    const addProductToCategory = async (category, productData) => {
        try {
            const newProduct = await productsAPI.create({ ...productData, category });
            setProducts((prev) => ({
                ...prev,
                [category]: [...(prev[category] || []), newProduct],
            }));
            return newProduct;
        } catch (err) {
            console.error('Error adding product:', err);
            throw err;
        }
    };
    
    const removeProductFromCategory = async (category, productId) => {
        try {
            await productsAPI.delete(productId);
            setProducts((prev) => ({
                ...prev,
                [category]: prev[category]?.filter((product) => product._id !== productId),
            }));
        } catch (err) {
            console.error('Error removing product:', err);
            throw err;
        }
    };

    const updateProduct = async (category, productId, productData) => {
        try {
            const updatedProduct = await productsAPI.update(productId, productData);
            setProducts((prev) => ({
                ...prev,
                [category]: prev[category]?.map((product) => 
                    product._id === productId ? updatedProduct : product
                ),
            }));
            return updatedProduct;
        } catch (err) {
            console.error('Error updating product:', err);
            throw err;
        }
    };
    

    return (
        <ProductContext.Provider value={{ 
            products, 
            loading, 
            error, 
            addProductToCategory, 
            removeProductFromCategory,
            updateProduct,
            refreshProducts: fetchAllProducts
        }}>
            {children}
        </ProductContext.Provider>
    );
}

export const useProductContext = () => useContext(ProductContext);

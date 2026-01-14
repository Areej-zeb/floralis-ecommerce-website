import React, { useState } from 'react';
import { useProductContext } from './ProductContext';
import './EmployeePortal.css'

function EmployeePortal() {
    const { addProductToCategory, removeProductFromCategory, products } = useProductContext();

    const [newProduct, setNewProduct] = useState({
        name: '',
        imgSrc: '',
        description: '',
        price: 0,
        highlights: '',
        ingredients: '',
        category: '', // Dropdown selection
    });

    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedProduct, setSelectedProduct] = useState('');

    const handleAddProduct = () => {
        const { category, ...productDetails } = newProduct;

        if (category) {
            addProductToCategory(category, productDetails);
            setNewProduct({ name: '', imgSrc: '', description: '', price: 0, highlights: '', ingredients: '', category: '' });
        } else {
            alert('Please select a category.');
        }
    };

    const handleRemoveProduct = () => {
        if (selectedCategory && selectedProduct) {
            removeProductFromCategory(selectedCategory, selectedProduct);
            setSelectedCategory('');
            setSelectedProduct('');
        } else {
            alert('Please select a category and a product to remove.');
        }
    };

    return (
        <div className="employee-portal">
            <h2>Employee Portal</h2>

            <h3>Add Product</h3>
            <label>
                Product Name:
                <input
                    type="text"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                />
            </label>
            <label>
                Image URL:
                <input
                    type="text"
                    value={newProduct.imgSrc}
                    onChange={(e) => setNewProduct({ ...newProduct, imgSrc: e.target.value })}
                />
            </label>
            <label>
                Price:
                <input
                    type="number"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) })}
                />
            </label>
            <label>
                Description:
                <textarea
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                />
            </label>
            <label>
                Highlights:
                <textarea
                    value={newProduct.highlights}
                    onChange={(e) => setNewProduct({ ...newProduct, highlights: e.target.value })}
                />
            </label>
            <label>
                Ingredients:
                <textarea
                    value={newProduct.ingredients}
                    onChange={(e) => setNewProduct({ ...newProduct, ingredients: e.target.value })}
                />
            </label>
            <label>
                Category:
                <select
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                >
                    <option value="">Select Category</option>
                    {Object.keys(products).map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </label>
            <button onClick={handleAddProduct}>Add Product</button>

            <h3>Remove Product</h3>
            <label>
                Category:
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    <option value="">Select Category</option>
                    {Object.keys(products).map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </label>
            {selectedCategory && (
                <label>
                    Product:
                    <select
                        value={selectedProduct}
                        onChange={(e) => setSelectedProduct(e.target.value)}
                    >
                        <option value="">Select Product</option>
                        {products[selectedCategory]?.map((product) => (
                            <option key={product.name} value={product.name}>
                                {product.name}
                            </option>
                        ))}
                    </select>
                </label>
            )}
            <button onClick={handleRemoveProduct}>Remove Product</button>

            <h3>Products:</h3>
            <ul>
                {Object.entries(products).map(([category, productList]) => (
                    <li key={category}>
                        <strong>{category}</strong>
                        <ul>
                            {productList.map((product) => (
                                <li key={product.name}>{product.name}</li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default EmployeePortal;

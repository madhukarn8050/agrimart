import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const AddProductPage = () => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState(0);
    const [image, setImage] = useState('');
    const [brand, setBrand] = useState('');
    const [category, setCategory] = useState('');
    const [countInStock, setCountInStock] = useState(0);
    const [description, setDescription] = useState('');

    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
                body: JSON.stringify({
                    name,
                    price,
                    image,
                    brand,
                    category,
                    countInStock,
                    description,
                }),
            });
            if (res.ok) {
                navigate('/farmer/dashboard');
            } else {
                alert('Failed to create product');
            }
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">Add Product</h1>
            <form onSubmit={submitHandler} className="max-w-lg mx-auto bg-white p-8 rounded shadow-md">
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border p-2 rounded" required />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Price</label>
                    <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full border p-2 rounded" required />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Image URL</label>
                    <input type="text" value={image} onChange={(e) => setImage(e.target.value)} className="w-full border p-2 rounded" required />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Brand</label>
                    <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} className="w-full border p-2 rounded" required />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Category</label>
                    <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border p-2 rounded" required />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Count In Stock</label>
                    <input type="number" value={countInStock} onChange={(e) => setCountInStock(e.target.value)} className="w-full border p-2 rounded" required />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 mb-2">Description</label>
                    <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border p-2 rounded" required></textarea>
                </div>
                <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">Add Product</button>
            </form>
        </div>
    );
};

export default AddProductPage;

import { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const ProductDetailsPage = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [qty, setQty] = useState(1);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`http://localhost:5000/api/products/${id}`);
                const data = await res.json();
                setProduct(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchProduct();
    }, [id]);

    const addToCartHandler = () => {
        const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        const existItem = cartItems.find((x) => x.product === product._id);

        if (existItem) {
            const newCartItems = cartItems.map((x) =>
                x.product === product._id ? { ...x, qty: Number(qty) } : x
            );
            localStorage.setItem('cartItems', JSON.stringify(newCartItems));
        } else {
            const item = {
                product: product._id,
                name: product.name,
                image: product.image,
                price: product.price,
                countInStock: product.countInStock,
                qty: Number(qty),
            };
            localStorage.setItem('cartItems', JSON.stringify([...cartItems, item]));
        }
        navigate('/cart');
    };

    if (!product) return <div className="flex justify-center items-center h-screen"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div></div>;

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <div className="h-96 md:h-auto">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-8 md:p-12 flex flex-col justify-center">
                        <div className="uppercase tracking-wide text-sm text-primary-600 font-bold mb-2">{product.category}</div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
                        <div className="flex items-center mb-6">
                            <div className="flex text-yellow-400">
                                {'★'.repeat(Math.round(product.rating))}
                                <span className="text-gray-300">{'★'.repeat(5 - Math.round(product.rating))}</span>
                            </div>
                            <span className="text-gray-500 ml-2">({product.numReviews} reviews)</span>
                        </div>
                        <p className="text-gray-600 text-lg mb-8 leading-relaxed">{product.description}</p>

                        <div className="flex items-center justify-between mb-8 border-t border-b border-gray-100 py-4">
                            <span className="text-3xl font-bold text-gray-900">₹{product.price}</span>
                            <div className={`px-4 py-1 rounded-full text-sm font-semibold ${product.countInStock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                            </div>
                        </div>

                        {product.countInStock > 0 && (
                            <div className="flex space-x-4">
                                <div className="w-24">
                                    <select
                                        value={qty}
                                        onChange={(e) => setQty(e.target.value)}
                                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-green-500 focus:border-green-500"
                                    >
                                        {[...Array(product.countInStock).keys()].map((x) => (
                                            <option key={x + 1} value={x + 1}>
                                                {x + 1}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <button
                                    onClick={addToCartHandler}
                                    className="flex-1 bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition-colors shadow-md hover:shadow-lg"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsPage;

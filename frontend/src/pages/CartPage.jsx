import { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const CartPage = () => {
    const [cartItems, setCartItems] = useState([]);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem('cartItems')) || [];
        setCartItems(items);
    }, []);

    const removeFromCartHandler = (id) => {
        const newItems = cartItems.filter((x) => x.product !== id);
        setCartItems(newItems);
        localStorage.setItem('cartItems', JSON.stringify(newItems));
    };

    const updateQtyHandler = (id, qty) => {
        const newItems = cartItems.map((item) =>
            item.product === id ? { ...item, qty: Number(qty) } : item
        );
        setCartItems(newItems);
        localStorage.setItem('cartItems', JSON.stringify(newItems));
    };

    const checkoutHandler = () => {
        if (!user) {
            navigate('/login?redirect=checkout');
        } else {
            navigate('/checkout');
        }
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <div className="bg-white p-12 rounded-xl shadow-sm text-center">
                    <div className="text-6xl mb-4">🛒</div>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Your cart is empty</h2>
                    <Link to="/" className="inline-block bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition-colors shadow-md">
                        Start Shopping
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item) => (
                            <div key={item.product} className="bg-white p-4 rounded-xl shadow-sm flex items-center transition-shadow hover:shadow-md">
                                <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg" />
                                <div className="flex-1 ml-6">
                                    <Link to={`/product/${item.product}`} className="text-lg font-bold text-gray-900 hover:text-green-600">{item.name}</Link>
                                    <div className="text-gray-500 mt-1">₹{item.price}</div>
                                </div>
                                <div className="mx-6 flex items-center gap-3">
                                    <button
                                        disabled={item.qty <= 1}
                                        onClick={() => updateQtyHandler(item.product, item.qty - 1)}
                                        className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 disabled:opacity-50"
                                    >
                                        -
                                    </button>
                                    <span className="font-medium w-4 text-center">{item.qty}</span>
                                    <button
                                        disabled={item.qty >= item.countInStock}
                                        onClick={() => updateQtyHandler(item.product, item.qty + 1)}
                                        className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 disabled:opacity-50"
                                    >
                                        +
                                    </button>
                                </div>
                                <button onClick={() => removeFromCartHandler(item.product)} className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-colors">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-md h-fit border border-gray-100">
                        <h2 className="text-xl font-bold mb-6 text-gray-900">Order Summary</h2>
                        <div className="flex justify-between mb-4 text-gray-600">
                            <span>Items ({cartItems.reduce((acc, item) => acc + Number(item.qty), 0)})</span>
                            <span>₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}</span>
                        </div>
                        <div className="border-t border-gray-100 pt-4 mb-6">
                            <div className="flex justify-between text-xl font-bold text-gray-900">
                                <span>Total</span>
                                <span>₹{cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2)}</span>
                            </div>
                        </div>
                        <button
                            onClick={checkoutHandler}
                            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl"
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;

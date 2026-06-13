import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/products');
                const data = await res.json();
                setProducts(data);
            } catch (error) {
                console.error('Error fetching products:', error);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-green-800 to-green-600 text-white py-24 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] opacity-20 bg-cover bg-center"></div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-slide-up">Fresh from the Farm</h1>
                    <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        Connect directly with farmers and get the freshest produce delivered to your doorstep.
                    </p>
                    <a href="#products" className="bg-white text-green-700 px-8 py-3 rounded-full font-semibold text-lg hover:bg-green-50 transition-colors shadow-lg animate-slide-up inline-block" style={{ animationDelay: '0.2s' }}>
                        Shop Now
                    </a>
                </div>
            </div>

            {/* Products Section */}
            <div id="products" className="container mx-auto px-4 py-16">
                <div className="flex justify-between items-end mb-10">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">Featured Products</h2>
                        <p className="text-gray-500">Handpicked fresh items just for you</p>
                    </div>
                    <Link to="/products" className="text-green-600 font-medium hover:text-green-700 hidden md:block">View All &rarr;</Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <div key={product._id} className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full">
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                                {product.countInStock === 0 && (
                                    <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                        Out of Stock
                                    </div>
                                )}
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <div className="text-xs text-green-600 font-semibold mb-2 uppercase tracking-wide">{product.category}</div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-green-700 transition-colors">{product.name}</h3>
                                <div className="flex items-center mb-4">
                                    <div className="flex text-yellow-400 text-sm">
                                        {'★'.repeat(Math.round(product.rating))}
                                        <span className="text-gray-300">{'★'.repeat(5 - Math.round(product.rating))}</span>
                                    </div>
                                    <span className="text-gray-400 text-xs ml-2">({product.numReviews} reviews)</span>
                                </div>
                                <div className="mt-auto flex items-center justify-between">
                                    <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
                                    <Link to={`/product/${product._id}`} className="bg-green-50 text-green-700 p-3 rounded-full hover:bg-green-600 hover:text-white transition-all duration-300">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HomePage;

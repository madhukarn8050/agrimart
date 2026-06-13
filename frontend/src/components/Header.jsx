import { Link } from 'react-router-dom';
import { useContext, useState } from 'react';
import AuthContext from '../context/AuthContext';

const Header = () => {
    const { user, logout } = useContext(AuthContext);
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-green-700 flex items-center gap-2">
                    <span className="bg-green-100 text-green-700 p-2 rounded-lg">🌱</span>
                    AgriMart
                </Link>

                {/* Mobile Menu Button */}
                <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-600 focus:outline-none">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                    </svg>
                </button>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-8">
                    <Link to="/cart" className="text-gray-600 hover:text-green-600 font-medium transition-colors flex items-center gap-1">
                        <span>🛒</span> Cart
                    </Link>
                    {user ? (
                        <div className="flex items-center gap-6">
                            <span className="text-gray-700 font-medium">Hi, {user.name.split(' ')[0]}</span>
                            {user.role === 'farmer' && <Link to="/farmer/dashboard" className="text-gray-600 hover:text-green-600 font-medium transition-colors">Dashboard</Link>}
                            {user.role === 'vendor' && <Link to="/vendor/dashboard" className="text-gray-600 hover:text-green-600 font-medium transition-colors">Dashboard</Link>}
                            {user.role === 'admin' && <Link to="/admin/dashboard" className="text-gray-600 hover:text-green-600 font-medium transition-colors">Dashboard</Link>}
                            <button onClick={logout} className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition-colors shadow-md hover:shadow-lg">
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/login" className="text-gray-600 hover:text-green-600 font-medium transition-colors">Login</Link>
                            <Link to="/register" className="bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition-colors shadow-md hover:shadow-lg">
                                Register
                            </Link>
                        </div>
                    )}
                </nav>

                {/* Mobile Nav */}
                {isOpen && (
                    <div className="absolute top-16 left-0 w-full bg-white shadow-lg md:hidden flex flex-col p-4 space-y-4 animate-fade-in">
                        <Link to="/cart" className="text-gray-600 hover:text-green-600" onClick={() => setIsOpen(false)}>Cart</Link>
                        {user ? (
                            <>
                                <span className="text-gray-700 font-medium">Hi, {user.name}</span>
                                {user.role === 'farmer' && <Link to="/farmer/dashboard" className="text-gray-600 hover:text-green-600" onClick={() => setIsOpen(false)}>Dashboard</Link>}
                                {user.role === 'vendor' && <Link to="/vendor/dashboard" className="text-gray-600 hover:text-green-600" onClick={() => setIsOpen(false)}>Dashboard</Link>}
                                {user.role === 'admin' && <Link to="/admin/dashboard" className="text-gray-600 hover:text-green-600" onClick={() => setIsOpen(false)}>Dashboard</Link>}
                                <button onClick={() => { logout(); setIsOpen(false); }} className="text-left text-red-600 hover:text-red-700">Logout</button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-600 hover:text-green-600" onClick={() => setIsOpen(false)}>Login</Link>
                                <Link to="/register" className="text-green-600 font-medium" onClick={() => setIsOpen(false)}>Register</Link>
                            </>
                        )}
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;

import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Header() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const location = useLocation();

    // Check authentication status on every route change
    useEffect(() => {
        const token = localStorage.getItem("token");
        setIsAuthenticated(!!token);
    }, [location]);

    return (
        <header className="navbar">
            <div className="container d-flex justify-content-between align-items-center">
                <Link to="/" className="navbar-brand">Voyago</Link>
                <nav className="nav-links">
                    <Link to="/" className="nav-link">Главная</Link>
                    <Link to="/tours" className="nav-link">Туры</Link>
                    {isAuthenticated ? (
                        <>
                            <Link to="/favorites" className="nav-link">Избранное</Link>
                            <Link to="/cart" className="nav-link">Корзина</Link>
                            <Link to="/profile" className="nav-link">Профиль</Link>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link ms-3 px-4 py-2 rounded-pill text-white shadow-sm" style={{
                                border: 'none',
                                fontWeight: '600',
                                transition: 'all 0.3s ease'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(249, 115, 22, 0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 .125rem .25rem rgba(0,0,0,.075)';
                                }}>Вход</Link>
                            <Link to="/register" className="nav-link">Регистрация</Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}

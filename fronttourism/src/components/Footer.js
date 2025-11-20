import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer style={{
            background: 'linear-gradient(135deg, #0F172A 0%, #1e293b 100%)',
            color: 'white',
            padding: '3rem 0 1.5rem',
            marginTop: 'auto'
        }}>
            <div className="container">
                <div className="row">
                    {/* Brand Section */}
                    <div className="col-md-4 mb-4">
                        <h3 style={{
                            fontSize: '1.8rem',
                            fontWeight: 800,
                            background: 'linear-gradient(135deg, #ffffff 0%, #F97316 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            marginBottom: '1rem'
                        }}>
                            <i className="bi bi-globe-americas me-2"></i>
                            Voyago
                        </h3>
                        <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '1rem', lineHeight: '1.6' }}>
                            Откройте для себя мир удивительных путешествий. Мы предлагаем лучшие туры по всему миру.
                        </p>
                        <div className="mt-3">
                            <a href="#" style={{
                                color: 'white',
                                fontSize: '1.5rem',
                                marginRight: '1rem',
                                transition: 'all 0.3s ease'
                            }}>
                                <i className="bi bi-facebook"></i>
                            </a>
                            <a href="#" style={{
                                color: 'white',
                                fontSize: '1.5rem',
                                marginRight: '1rem',
                                transition: 'all 0.3s ease'
                            }}>
                                <i className="bi bi-instagram"></i>
                            </a>
                            <a href="#" style={{
                                color: 'white',
                                fontSize: '1.5rem',
                                marginRight: '1rem',
                                transition: 'all 0.3s ease'
                            }}>
                                <i className="bi bi-twitter"></i>
                            </a>
                            <a href="#" style={{
                                color: 'white',
                                fontSize: '1.5rem',
                                transition: 'all 0.3s ease'
                            }}>
                                <i className="bi bi-youtube"></i>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-4 mb-4">
                        <h5 style={{
                            fontWeight: 700,
                            marginBottom: '1.5rem',
                            color: '#F97316',
                            fontSize: '1.2rem'
                        }}>
                            Быстрые ссылки
                        </h5>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ marginBottom: '0.75rem' }}>
                                <Link to="/" style={{
                                    color: 'rgba(255, 255, 255, 0.8)',
                                    textDecoration: 'none',
                                    fontSize: '1rem',
                                    transition: 'all 0.3s ease'
                                }}>
                                    <i className="bi bi-chevron-right me-2" style={{ color: '#F97316' }}></i>
                                    Главная
                                </Link>
                            </li>
                            <li style={{ marginBottom: '0.75rem' }}>
                                <Link to="/tours" style={{
                                    color: 'rgba(255, 255, 255, 0.8)',
                                    textDecoration: 'none',
                                    fontSize: '1rem',
                                    transition: 'all 0.3s ease'
                                }}>
                                    <i className="bi bi-chevron-right me-2" style={{ color: '#F97316' }}></i>
                                    Туры
                                </Link>
                            </li>
                            <li style={{ marginBottom: '0.75rem' }}>
                                <Link to="/favorites" style={{
                                    color: 'rgba(255, 255, 255, 0.8)',
                                    textDecoration: 'none',
                                    fontSize: '1rem',
                                    transition: 'all 0.3s ease'
                                }}>
                                    <i className="bi bi-chevron-right me-2" style={{ color: '#F97316' }}></i>
                                    Избранное
                                </Link>
                            </li>
                            <li style={{ marginBottom: '0.75rem' }}>
                                <Link to="/cart" style={{
                                    color: 'rgba(255, 255, 255, 0.8)',
                                    textDecoration: 'none',
                                    fontSize: '1rem',
                                    transition: 'all 0.3s ease'
                                }}>
                                    <i className="bi bi-chevron-right me-2" style={{ color: '#F97316' }}></i>
                                    Корзина
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="col-md-4 mb-4">
                        <h5 style={{
                            fontWeight: 700,
                            marginBottom: '1.5rem',
                            color: '#F97316',
                            fontSize: '1.2rem'
                        }}>
                            Контакты
                        </h5>
                        <div style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                            <p style={{ marginBottom: '1rem', fontSize: '1rem' }}>
                                <i className="bi bi-geo-alt-fill me-2" style={{ color: '#F97316' }}></i>
                                Караганда, Казахстан
                            </p>
                            <p style={{ marginBottom: '1rem', fontSize: '1rem' }}>
                                <i className="bi bi-envelope-fill me-2" style={{ color: '#F97316' }}></i>
                                info@voyago.kz
                            </p>
                            <p style={{ marginBottom: '1rem', fontSize: '1rem' }}>
                                <i className="bi bi-telephone-fill me-2" style={{ color: '#F97316' }}></i>
                                +7 (700) 294-41-51
                            </p>
                            <p style={{ marginBottom: '0', fontSize: '1rem' }}>
                                <i className="bi bi-clock-fill me-2" style={{ color: '#F97316' }}></i>
                                Пн-Пт: 9:00 - 18:00
                            </p>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div style={{
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                    marginTop: '2rem',
                    paddingTop: '1.5rem',
                    textAlign: 'center'
                }}>
                    <p style={{
                        color: 'rgba(255, 255, 255, 0.6)',
                        margin: 0,
                        fontSize: '0.95rem'
                    }}>
                        © 2025 <span style={{ color: '#F97316', fontWeight: 600 }}>WebTourism</span>. Все права защищены.
                    </p>
                </div>
            </div>
        </footer>
    );
}

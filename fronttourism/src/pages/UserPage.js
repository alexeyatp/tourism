import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMe } from "../api/userApi";
import { getFavorites } from "../api/favoritesApi";
import { getCart } from "../api/bookingsApi";

export default function UserPage() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [stats, setStats] = useState({
        favorites: 0,
        bookings: 0
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const userResponse = await getMe();
                setUser(userResponse.data);

                // Fetch stats
                try {
                    const favoritesResponse = await getFavorites();
                    const bookingsResponse = await getCart();
                    // Count only pending bookings (not paid ones)
                    const pendingBookings = bookingsResponse.data.filter(item => item.status === 'pending');
                    setStats({
                        favorites: favoritesResponse.data.length,
                        bookings: pendingBookings.length
                    });
                } catch (err) {
                    console.log("Could not fetch stats:", err);
                }
            } catch (err) {
                console.error("Failed to fetch user profile", err);
                setError("Failed to load profile. Please log in.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    if (loading) {
        return (
            <div className="container mt-5 text-center py-5">
                <div className="spinner-border" style={{ color: '#F97316' }} role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (error) return <div className="container mt-5 alert alert-danger">{error}</div>;
    if (!user) return null;

    const userInitial = user.username.charAt(0).toUpperCase();

    return (
        <div style={{
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            minHeight: '100vh',
            padding: '3rem 0'
        }}>
            <div className="container">
                {/* Header Card */}
                <div className="card shadow-lg mb-4" style={{
                    border: 'none',
                    borderRadius: '20px',
                    overflow: 'hidden'
                }}>
                    <div style={{
                        background: 'linear-gradient(135deg, #0F172A 0%, #F97316 100%)',
                        padding: '3rem 2rem',
                        color: 'white',
                        position: 'relative'
                    }}>
                        <div className="row align-items-center">
                            <div className="col-md-3 text-center">
                                {user.avatar ? (
                                    <img
                                        src={user.avatar}
                                        alt="Avatar"
                                        className="rounded-circle"
                                        style={{
                                            width: "150px",
                                            height: "150px",
                                            objectFit: "cover",
                                            border: '5px solid rgba(255, 255, 255, 0.3)',
                                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
                                        }}
                                    />
                                ) : (
                                    <div
                                        className="rounded-circle d-flex justify-content-center align-items-center mx-auto"
                                        style={{
                                            width: "150px",
                                            height: "150px",
                                            background: 'rgba(255, 255, 255, 0.2)',
                                            backdropFilter: 'blur(10px)',
                                            border: '5px solid rgba(255, 255, 255, 0.3)',
                                            fontSize: "4rem",
                                            fontWeight: 700,
                                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
                                        }}
                                    >
                                        {userInitial}
                                    </div>
                                )}
                            </div>
                            <div className="col-md-9">
                                <h1 className="mb-2" style={{ fontWeight: 700, fontSize: '2.5rem' }}>
                                    {user.first_name && user.last_name
                                        ? `${user.first_name} ${user.last_name}`
                                        : user.username}
                                </h1>
                                <p className="mb-0" style={{ fontSize: '1.2rem', opacity: 0.9 }}>
                                    <i className="bi bi-envelope me-2"></i> {user.email}
                                </p>
                                {user.phone && (
                                    <p className="mb-0 mt-2" style={{ fontSize: '1.1rem', opacity: 0.9 }}>
                                        <i className="bi bi-telephone me-2"></i> {user.phone}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="row mb-4">
                    <div className="col-md-4 mb-3">
                        <div className="card shadow-sm h-100" style={{
                            borderRadius: '16px',
                            border: '2px solid rgba(249, 115, 22, 0.2)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 10px 30px rgba(249, 115, 22, 0.3)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
                            }}
                            onClick={() => navigate('/favorites')}
                        >
                            <div className="card-body text-center p-4">
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #ff6b6b, #ee5a6f)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 1rem',
                                    boxShadow: '0 8px 20px rgba(255, 107, 107, 0.3)'
                                }}>
                                    <i className="bi bi-heart-fill" style={{ fontSize: '2rem', color: 'white' }}></i>
                                </div>
                                <h3 style={{
                                    fontSize: '2.5rem',
                                    fontWeight: 800,
                                    background: 'linear-gradient(135deg, #ff6b6b, #ee5a6f)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    marginBottom: '0.5rem'
                                }}>
                                    {stats.favorites}
                                </h3>
                                <p style={{ color: '#6b7280', fontWeight: 600, fontSize: '1.1rem', margin: 0 }}>
                                    Избранное
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4 mb-3">
                        <div className="card shadow-sm h-100" style={{
                            borderRadius: '16px',
                            border: '2px solid rgba(249, 115, 22, 0.2)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 10px 30px rgba(249, 115, 22, 0.3)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
                            }}
                            onClick={() => navigate('/cart')}
                        >
                            <div className="card-body text-center p-4">
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #0F172A 0%, #F97316 100%)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 1rem',
                                    boxShadow: '0 8px 20px rgba(249, 115, 22, 0.3)'
                                }}>
                                    <i className="bi bi-cart-fill" style={{ fontSize: '2rem', color: 'white' }}></i>
                                </div>
                                <h3 style={{
                                    fontSize: '2.5rem',
                                    fontWeight: 800,
                                    background: 'linear-gradient(135deg, #0F172A 0%, #F97316 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    marginBottom: '0.5rem'
                                }}>
                                    {stats.bookings}
                                </h3>
                                <p style={{ color: '#6b7280', fontWeight: 600, fontSize: '1.1rem', margin: 0 }}>
                                    В корзине
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4 mb-3">
                        <div className="card shadow-sm h-100" style={{
                            borderRadius: '16px',
                            border: '2px solid rgba(249, 115, 22, 0.2)',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 10px 30px rgba(249, 115, 22, 0.3)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
                            }}
                            onClick={() => navigate('/tours')}
                        >
                            <div className="card-body text-center p-4">
                                <div style={{
                                    width: '80px',
                                    height: '80px',
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    margin: '0 auto 1rem',
                                    boxShadow: '0 8px 20px rgba(102, 126, 234, 0.3)'
                                }}>
                                    <i className="bi bi-compass-fill" style={{ fontSize: '2rem', color: 'white' }}></i>
                                </div>
                                <h3 style={{
                                    fontSize: '2rem',
                                    fontWeight: 700,
                                    color: '#1f2937',
                                    marginBottom: '0.5rem'
                                }}>
                                    Туры
                                </h3>
                                <p style={{ color: '#6b7280', fontWeight: 600, fontSize: '1.1rem', margin: 0 }}>
                                    Посмотреть все
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Actions Card */}
                <div className="card shadow-sm" style={{
                    borderRadius: '16px',
                    border: '2px solid rgba(249, 115, 22, 0.2)'
                }}>
                    <div className="card-body p-4">
                        <h4 className="mb-4" style={{ fontWeight: 700, color: '#1f2937' }}>
                            <i className="bi bi-gear-fill me-2" style={{ color: '#F97316' }}></i>
                            Действия
                        </h4>
                        <div className="d-grid gap-3">
                            <button
                                className="btn btn-lg"
                                onClick={handleLogout}
                                style={{
                                    background: 'linear-gradient(135deg, #ff6b6b, #ee5a6f)',
                                    color: 'white',
                                    fontWeight: 700,
                                    borderRadius: '12px',
                                    border: 'none',
                                    padding: '1rem',
                                    fontSize: '1.1rem',
                                    boxShadow: '0 6px 16px rgba(255, 107, 107, 0.3)',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 10px 24px rgba(255, 107, 107, 0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 6px 16px rgba(255, 107, 107, 0.3)';
                                }}
                            >
                                <i className="bi bi-box-arrow-right me-2"></i> Выйти из аккаунта
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

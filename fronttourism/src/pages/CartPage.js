import { useEffect, useState } from "react";
import { getCart, removeFromCart, checkout } from "../api/bookingsApi";
import { Link } from "react-router-dom";

export default function CartPage() {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            const response = await getCart();
            // Filter only pending items
            const pendingItems = response.data.filter(item => item.status === 'pending');
            setCartItems(pendingItems);
        } catch (err) {
            console.error("Failed to fetch cart", err);
            setError("Failed to load cart. Please log in.");
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = async (id) => {
        try {
            await removeFromCart(id);
            setCartItems(cartItems.filter(item => item.id !== id));
        } catch (err) {
            console.error("Failed to remove item", err);
            alert("Failed to remove item");
        }
    };

    const handleCheckout = async () => {
        if (cartItems.length === 0) return;

        try {
            // Checkout all items
            for (const item of cartItems) {
                await checkout(item.id);
            }
            alert("Все заказы успешно оплачены!");
            // Refetch cart to update the list (paid items should be filtered out)
            await fetchCart();
        } catch (err) {
            console.error("Failed to checkout", err);
            alert("Ошибка при оплате. Попробуйте снова.");
        }
    };

    const totalPrice = cartItems.reduce((sum, item) => sum + parseFloat(item.total_price), 0);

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

    return (
        <div style={{
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            minHeight: '100vh',
            padding: '3rem 0'
        }}>
            <div className="container">
                {/* Header */}
                <div className="mb-4">
                    <h2 style={{
                        fontSize: '2.5rem',
                        fontWeight: 700,
                        background: 'linear-gradient(135deg, #0F172A 0%, #F97316 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}>
                        <i className="bi bi-cart-fill me-3"></i>Корзина
                    </h2>
                    <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>
                        {cartItems.length > 0 ? `У вас ${cartItems.length} ${cartItems.length === 1 ? 'тур' : 'туров'} в корзине` : 'Ваша корзина пуста'}
                    </p>
                </div>

                {cartItems.length === 0 ? (
                    <div className="card shadow-sm" style={{
                        borderRadius: '16px',
                        border: '2px solid rgba(249, 115, 22, 0.2)',
                        padding: '3rem',
                        textAlign: 'center'
                    }}>
                        <i className="bi bi-cart-x" style={{ fontSize: '5rem', color: '#cbd5e1', marginBottom: '1rem' }}></i>
                        <h4 style={{ color: '#64748b', marginBottom: '1rem' }}>Ваша корзина пуста</h4>
                        <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>Добавьте туры в корзину, чтобы продолжить</p>
                        <Link to="/tours" className="btn btn-lg" style={{
                            background: 'linear-gradient(135deg, #0F172A 0%, #F97316 100%)',
                            color: 'white',
                            fontWeight: 700,
                            padding: '1rem 2rem',
                            borderRadius: '12px',
                            border: 'none',
                            boxShadow: '0 6px 16px rgba(249, 115, 22, 0.3)',
                            display: 'inline-block'
                        }}>
                            <i className="bi bi-compass me-2"></i>Посмотреть туры
                        </Link>
                    </div>
                ) : (
                    <div className="row">
                        {/* Cart Items List */}
                        <div className="col-8 mb-4">
                            <div className="card shadow-sm" style={{
                                borderRadius: '16px',
                                border: '2px solid rgba(249, 115, 22, 0.2)'
                            }}>
                                <div className="card-body p-0">
                                    {cartItems.map((item, index) => (
                                        <div
                                            key={item.id}
                                            style={{
                                                padding: '1.5rem',
                                                borderBottom: index < cartItems.length - 1 ? '1px solid #f1f5f9' : 'none',
                                                transition: 'all 0.3s ease'
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.background = '#f8fafc';
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.background = 'transparent';
                                            }}
                                        >
                                            <div className="row align-items-center">
                                                {/* Image */}
                                                <div className="col-md-3">
                                                    {item.tour_details.images && item.tour_details.images.length > 0 ? (
                                                        <img
                                                            src={item.tour_details.images[0].image}
                                                            alt={item.tour_details.title}
                                                            style={{
                                                                width: '100%',
                                                                height: '120px',
                                                                objectFit: 'cover',
                                                                borderRadius: '12px',
                                                                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                                                            }}
                                                        />
                                                    ) : (
                                                        <div style={{
                                                            width: '100%',
                                                            height: '120px',
                                                            background: 'linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%)',
                                                            borderRadius: '12px',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            color: 'white'
                                                        }}>
                                                            <i className="bi bi-image" style={{ fontSize: '2rem' }}></i>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Details */}
                                                <div className="col-md-6">
                                                    <h5 style={{ fontWeight: 700, color: '#1f2937', marginBottom: '0.5rem' }}>
                                                        {item.tour_details.title}
                                                    </h5>
                                                    <p style={{ color: '#6b7280', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
                                                        <i className="bi bi-geo-alt-fill me-2" style={{ color: '#F97316' }}></i>
                                                        {item.tour_details.city}, {item.tour_details.country}
                                                    </p>
                                                    <div className="d-flex gap-3 mt-2">
                                                        <span style={{
                                                            background: 'rgba(249, 115, 22, 0.1)',
                                                            color: '#F97316',
                                                            padding: '0.25rem 0.75rem',
                                                            borderRadius: '20px',
                                                            fontSize: '0.85rem',
                                                            fontWeight: 600
                                                        }}>
                                                            <i className="bi bi-calendar-event me-1"></i>
                                                            {item.start_date}
                                                        </span>
                                                        <span style={{
                                                            background: 'rgba(249, 115, 22, 0.1)',
                                                            color: '#F97316',
                                                            padding: '0.25rem 0.75rem',
                                                            borderRadius: '20px',
                                                            fontSize: '0.85rem',
                                                            fontWeight: 600
                                                        }}>
                                                            <i className="bi bi-people me-1"></i>
                                                            {item.persons_count} чел.
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Price & Actions */}
                                                <div className="col-md-3 text-end">
                                                    <h4 style={{
                                                        fontSize: '1.75rem',
                                                        fontWeight: 800,
                                                        background: 'linear-gradient(135deg, #0F172A 0%, #F97316 100%)',
                                                        WebkitBackgroundClip: 'text',
                                                        WebkitTextFillColor: 'transparent',
                                                        backgroundClip: 'text',
                                                        marginBottom: '1rem'
                                                    }}>
                                                        {item.total_price} ₽
                                                    </h4>
                                                    <button
                                                        className="btn btn-sm"
                                                        onClick={() => handleRemove(item.id)}
                                                        style={{
                                                            background: 'transparent',
                                                            border: '2px solid #ef4444',
                                                            color: '#ef4444',
                                                            fontWeight: 600,
                                                            borderRadius: '8px',
                                                            padding: '0.5rem 1rem',
                                                            transition: 'all 0.3s ease'
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.currentTarget.style.background = '#ef4444';
                                                            e.currentTarget.style.color = 'white';
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.currentTarget.style.background = 'transparent';
                                                            e.currentTarget.style.color = '#ef4444';
                                                        }}
                                                    >
                                                        <i className="bi bi-trash me-2"></i>Удалить
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Summary Card */}
                        <div className="col-4">
                            <div className="card shadow-lg sticky-top" style={{
                                borderRadius: '16px',
                                border: '2px solid rgba(249, 115, 22, 0.2)',
                                top: '100px'
                            }}>
                                <div className="card-body p-4">
                                    <h4 style={{ fontWeight: 700, color: '#1f2937', marginBottom: '1.5rem' }}>
                                        <i className="bi bi-receipt me-2" style={{ color: '#F97316' }}></i>
                                        Итого
                                    </h4>

                                    <div style={{
                                        background: 'rgba(249, 115, 22, 0.05)',
                                        padding: '1.5rem',
                                        borderRadius: '12px',
                                        marginBottom: '1.5rem'
                                    }}>
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <span style={{ color: '#6b7280', fontSize: '1rem' }}>Количество туров:</span>
                                            <strong style={{ color: '#1f2937', fontSize: '1.1rem' }}>{cartItems.length}</strong>
                                        </div>
                                        <hr style={{ borderColor: 'rgba(249, 115, 22, 0.2)', margin: '1rem 0' }} />
                                        <div className="d-flex justify-content-between align-items-center">
                                            <span style={{ fontSize: '1.3rem', fontWeight: 700, color: '#1f2937' }}>
                                                Итого:
                                            </span>
                                            <span style={{
                                                fontSize: '2.2rem',
                                                fontWeight: 800,
                                                background: 'linear-gradient(135deg, #0F172A 0%, #F97316 100%)',
                                                WebkitBackgroundClip: 'text',
                                                WebkitTextFillColor: 'transparent',
                                                backgroundClip: 'text'
                                            }}>
                                                {totalPrice.toFixed(2)} ₽
                                            </span>
                                        </div>
                                    </div>

                                    <button
                                        className="btn btn-lg w-100"
                                        onClick={handleCheckout}
                                        style={{
                                            background: 'linear-gradient(135deg, #0F172A 0%, #F97316 100%)',
                                            color: 'white',
                                            fontWeight: 700,
                                            padding: '1rem',
                                            borderRadius: '12px',
                                            border: 'none',
                                            fontSize: '1.1rem',
                                            boxShadow: '0 8px 20px rgba(249, 115, 22, 0.3)',
                                            transition: 'all 0.3s ease',
                                            marginBottom: '1rem'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-2px)';
                                            e.currentTarget.style.boxShadow = '0 12px 28px rgba(249, 115, 22, 0.4)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = '0 8px 20px rgba(249, 115, 22, 0.3)';
                                        }}
                                    >
                                        <i className="bi bi-credit-card me-2"></i>Оплатить все
                                    </button>

                                    <Link
                                        to="/tours"
                                        className="btn btn-outline-secondary w-100"
                                        style={{
                                            fontWeight: 600,
                                            borderRadius: '12px',
                                            padding: '0.75rem'
                                        }}
                                    >
                                        <i className="bi bi-arrow-left me-2"></i>Продолжить покупки
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

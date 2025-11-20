import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTours } from "../api/toursApi";
import { getFavorites, addFavorite, removeFavorite } from "../api/favoritesApi";

import { useSearchParams } from "react-router-dom";

export default function ToursPage() {
    const [tours, setTours] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchParams, setSearchParams] = useSearchParams();
    const [favorites, setFavorites] = useState([]);

    // Filter States
    const [country, setCountry] = useState("");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [sortBy, setSortBy] = useState("popular");

    useEffect(() => {
        fetchTours();
        fetchFavorites();
    }, [searchParams, sortBy]); // Re-fetch when URL params change or sortBy changes

    const fetchFavorites = async () => {
        try {
            const response = await getFavorites();
            // Extract tour IDs from favorites
            const favoriteTourIds = response.data.map(fav => fav.tour);
            setFavorites(favoriteTourIds);
        } catch (err) {
            // User might not be logged in, that's okay
            console.log("Could not fetch favorites:", err);
        }
    };

    const fetchTours = async () => {
        setLoading(true);
        try {
            const params = {
                search: searchParams.get("search") || "",
                country: country,
                min_price: minPrice,
                max_price: maxPrice,
                sort_by: sortBy // Add sortBy to params
            };
            // Remove empty keys
            Object.keys(params).forEach(key => params[key] === "" && delete params[key]);

            console.log('Fetching tours with params:', params);
            const response = await getTours(params);
            console.log('Received tours:', response.data);

            // Apply sorting on frontend
            let sortedTours = [...response.data];
            if (sortBy === 'price-low') {
                sortedTours.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
            } else if (sortBy === 'price-high') {
                sortedTours.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
            } else if (sortBy === 'rating') {
                sortedTours.sort((a, b) => b.rating - a.rating);
            }

            setTours(sortedTours);
        } catch (err) {
            console.error("Failed to fetch tours", err);
            setError("Failed to load tours.");
        } finally {
            setLoading(false);
        }
    };

    const handleFilterSubmit = (e) => {
        e.preventDefault();
        fetchTours();
    };

    const handleReset = async () => {
        // Clear all states
        setCountry("");
        setMinPrice("");
        setMaxPrice("");
        setSortBy("popular");
        setSearchParams({});

        // Fetch tours with empty filters immediately
        setLoading(true);
        try {
            const response = await getTours({});
            setTours(response.data);
        } catch (err) {
            console.error("Failed to fetch tours", err);
            setError("Failed to load tours.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid" style={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', minHeight: '100vh', padding: 0 }}>
            {/* Header with Filters */}
            <div style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                position: 'sticky',
                top: 0,
                zIndex: 10,
                borderBottom: '2px solid rgba(249, 115, 22, 0.3)'
            }}>
                <div className="container py-4">
                    {/* Title Section */}
                    <div className="mb-4">
                        <h2 style={{
                            fontSize: '2.25rem',
                            fontWeight: 700,
                            background: 'linear-gradient(135deg, #0F172A 0%, #F97316 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            marginBottom: '0.5rem'
                        }}>
                            Популярные туры
                        </h2>
                        <p style={{ color: '#6b7280', fontSize: '1.1rem', fontWeight: 500, margin: 0 }}>
                            Найдите путешествие своей мечты
                        </p>
                    </div>

                    {/* Filters */}
                    <div style={{
                        background: 'rgba(255, 255, 255, 0.85)',
                        padding: '1.5rem 2rem',
                        borderRadius: '16px',
                        boxShadow: '0 6px 18px rgba(0, 0, 0, 0.08)',
                        border: '2px solid rgba(249, 115, 22, 0.2)'
                    }}>
                        <form onSubmit={handleFilterSubmit}>
                            <div className="row g-4">
                                {/* Country */}
                                <div className="col-md-3">
                                    <h6 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#4b5563', marginBottom: '0.75rem' }}>
                                        Страна
                                    </h6>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Франция, Италия..."
                                        value={country}
                                        onChange={(e) => setCountry(e.target.value)}
                                        style={{
                                            padding: '0.75rem 1rem',
                                            borderRadius: '12px',
                                            border: '2px solid #e5e7eb',
                                            fontSize: '0.95rem',
                                            fontWeight: 600
                                        }}
                                    />
                                </div>

                                {/* Price Range */}
                                <div className="col-md-4">
                                    <h6 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#4b5563', marginBottom: '0.75rem' }}>
                                        Цена (₽)
                                    </h6>
                                    <div className="d-flex gap-2 align-items-center">
                                        <input
                                            type="number"
                                            className="form-control"
                                            placeholder="От"
                                            value={minPrice}
                                            onChange={(e) => setMinPrice(e.target.value)}
                                            style={{
                                                padding: '0.75rem 1rem',
                                                borderRadius: '12px',
                                                border: '2px solid #e5e7eb',
                                                fontSize: '0.95rem',
                                                fontWeight: 600
                                            }}
                                        />
                                        <span style={{ color: '#6b7280', fontWeight: 600 }}>-</span>
                                        <input
                                            type="number"
                                            className="form-control"
                                            placeholder="До"
                                            value={maxPrice}
                                            onChange={(e) => setMaxPrice(e.target.value)}
                                            style={{
                                                padding: '0.75rem 1rem',
                                                borderRadius: '12px',
                                                border: '2px solid #e5e7eb',
                                                fontSize: '0.95rem',
                                                fontWeight: 600
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Sorting */}
                                <div className="col-md-3">
                                    <h6 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#4b5563', marginBottom: '0.75rem' }}>
                                        Сортировка
                                    </h6>
                                    <select
                                        className="form-control"
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        style={{
                                            padding: '0.75rem 1rem',
                                            borderRadius: '12px',
                                            border: '2px solid #e5e7eb',
                                            fontSize: '0.95rem',
                                            fontWeight: 600,
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <option value="popular">Популярные</option>
                                        <option value="price-low">Цена: по возрастанию</option>
                                        <option value="price-high">Цена: по убыванию</option>
                                        <option value="rating">Высокий рейтинг</option>
                                    </select>
                                </div>

                                {/* Buttons */}
                                <div className="col-md-2">
                                    <h6 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'transparent', marginBottom: '0.75rem' }}>
                                        .
                                    </h6>
                                    <div className="d-flex gap-2">
                                        <button
                                            type="button"
                                            onClick={handleReset}
                                            style={{
                                                padding: '0.75rem 1rem',
                                                borderRadius: '12px',
                                                background: 'white',
                                                color: '#6b7280',
                                                border: '2px solid #e5e7eb',
                                                fontWeight: 600,
                                                cursor: 'pointer',
                                                transition: 'all 0.3s ease',
                                                flex: 1
                                            }}
                                        >
                                            Сбросить
                                        </button>
                                        <button
                                            type="submit"
                                            style={{
                                                padding: '0.75rem 1.5rem',
                                                borderRadius: '12px',
                                                background: 'linear-gradient(135deg, #0F172A 0%, #F97316 100%)',
                                                color: 'white',
                                                fontWeight: 600,
                                                border: 'none',
                                                cursor: 'pointer',
                                                transition: 'all 0.3s ease',
                                                boxShadow: '0 6px 16px rgba(249, 115, 22, 0.25)',
                                                flex: 1
                                            }}
                                        >
                                            Применить
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Tours Grid */}
            <div className="container py-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h3 className="mb-0" style={{ fontWeight: 700, color: '#1f2937' }}>Наши Туры</h3>
                    <span style={{
                        background: 'linear-gradient(135deg, #0F172A 0%, #F97316 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        fontWeight: 700,
                        fontSize: '1.1rem'
                    }}>
                        Найдено: {tours.length}
                    </span>
                </div>

                {loading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border" style={{ color: '#F97316' }} role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                ) : error ? (
                    <div className="alert alert-danger">{error}</div>
                ) : tours.length === 0 ? (
                    <div className="alert alert-info">
                        <i className="bi bi-info-circle me-2"></i>
                        Туры не найдены. Попробуйте изменить параметры поиска.
                    </div>
                ) : (
                    <div className="row">
                        {tours.map((tour) => (
                            <div key={tour.id} className="col-md-6 mb-4">
                                <div className="card shadow-sm hover-card" style={{
                                    height: '100%',
                                    borderRadius: '20px',
                                    border: '2px solid transparent',
                                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                                }}>
                                    {tour.images && tour.images.length > 0 ? (
                                        <img src={tour.images[0].image} className="card-img-top" alt={tour.title} style={{ height: "240px", objectFit: "cover", borderTopLeftRadius: '20px', borderTopRightRadius: '20px' }} />
                                    ) : (
                                        <div className="bg-secondary d-flex align-items-center justify-content-center text-white" style={{ height: "240px", borderTopLeftRadius: '20px', borderTopRightRadius: '20px' }}>
                                            <i className="bi bi-image" style={{ fontSize: "3rem" }}></i>
                                        </div>
                                    )}
                                    <div className="position-absolute top-0 end-0 p-2">
                                        <span className="badge" style={{
                                            background: 'rgba(255, 255, 255, 0.95)',
                                            backdropFilter: 'blur(10px)',
                                            color: '#F97316',
                                            fontWeight: 700,
                                            padding: '0.5rem 1rem',
                                            borderRadius: '20px',
                                            fontSize: '0.8rem',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.5px',
                                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                                        }}>
                                            {tour.country}
                                        </span>
                                    </div>
                                    <div className="card-body d-flex flex-column p-4">
                                        <h5 className="card-title mb-2" style={{ fontWeight: 700, fontSize: '1.4rem', color: '#1f2937' }}>{tour.title}</h5>
                                        <p className="card-text small text-muted mb-2">
                                            <i className="bi bi-geo-alt-fill me-1" style={{ color: '#F97316' }}></i> {tour.city}, {tour.country}
                                        </p>
                                        <p className="card-text flex-grow-1 mb-3" style={{ color: '#6b7280' }}>{tour.description ? tour.description.substring(0, 100) + "..." : ""}</p>

                                        <div className="mt-auto pt-3" style={{ borderTop: '1px solid #f3f4f6' }}>
                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                <div>
                                                    <div style={{ fontSize: '0.75rem', color: '#9ca3af', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Цена</div>
                                                    <div style={{
                                                        fontSize: '1.75rem',
                                                        fontWeight: 800,
                                                        background: 'linear-gradient(135deg, #0F172A 0%, #F97316 100%)',
                                                        WebkitBackgroundClip: 'text',
                                                        WebkitTextFillColor: 'transparent',
                                                        backgroundClip: 'text',
                                                        lineHeight: 1
                                                    }}>
                                                        {tour.price} ₽
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-grid gap-2">
                                                <Link to={`/tours/${tour.id}?from=tours`} className="btn btn-primary" style={{
                                                    background: 'linear-gradient(135deg, #0F172A 0%, #F97316 100%)',
                                                    border: 'none',
                                                    fontWeight: 700,
                                                    padding: '1rem',
                                                    borderRadius: '12px',
                                                    textTransform: 'uppercase',
                                                    letterSpacing: '1px',
                                                    boxShadow: '0 8px 20px rgba(249, 115, 22, 0.3)'
                                                }}>
                                                    Подробнее
                                                </Link>
                                                <button
                                                    className={favorites.includes(tour.id) ? "btn btn-danger" : "btn btn-outline-danger"}
                                                    title={favorites.includes(tour.id) ? "Удалить из избранного" : "В избранное"}
                                                    onClick={async () => {
                                                        try {
                                                            if (favorites.includes(tour.id)) {
                                                                await removeFavorite(tour.id);
                                                                setFavorites(favorites.filter(id => id !== tour.id));
                                                                alert("Удалено из избранного!");
                                                            } else {
                                                                await addFavorite(tour.id);
                                                                setFavorites([...favorites, tour.id]);
                                                                alert("Добавлено в избранное!");
                                                            }
                                                        } catch (err) {
                                                            alert("Failed. " + (err.response?.data ? JSON.stringify(err.response.data) : "Please login."));
                                                        }
                                                    }}
                                                    style={{
                                                        borderWidth: '2px',
                                                        fontWeight: 600,
                                                        borderRadius: '12px'
                                                    }}
                                                >
                                                    <i className={favorites.includes(tour.id) ? "bi bi-heart-fill me-2" : "bi bi-heart me-2"}></i>
                                                    {favorites.includes(tour.id) ? "В избранном" : "В избранное"}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

import { useEffect, useState } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { getTourById } from "../api/toursApi";
import { getFavorites } from "../api/favoritesApi";

export default function TourDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [tour, setTour] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [favorites, setFavorites] = useState([]);
    const [personCount, setPersonCount] = useState(1);

    useEffect(() => {
        const fetchTour = async () => {
            try {
                const response = await getTourById(id);
                setTour(response.data);
            } catch (err) {
                console.error("Failed to fetch tour details", err);
                setError("Failed to load tour details.");
            } finally {
                setLoading(false);
            }
        };

        const fetchFavorites = async () => {
            try {
                const response = await getFavorites();
                const favoriteTourIds = response.data.map(fav => fav.tour);
                setFavorites(favoriteTourIds);
            } catch (err) {
                console.log("Could not fetch favorites:", err);
            }
        };

        fetchTour();
        fetchFavorites();
    }, [id]);

    if (loading) return <div className="container mt-5 text-center py-5">Loading...</div>;
    if (error) return <div className="container mt-5"><div className="alert alert-danger">{error}</div></div>;
    if (!tour) return <div className="container mt-5"><div className="alert alert-info">Tour not found</div></div>;

    const images = tour.images && tour.images.length > 0 ? tour.images : [];

    const from = searchParams.get("from") || "tours";
    const backPath = from === "favorites" ? "/favorites" : "/tours";
    const backLabel = from === "favorites" ? "Назад к избранному" : "Назад к турам";

    return (
        <div className="container mt-5 mb-5">
            {/* Back Button */}
            <button
                className="btn btn-outline-secondary mb-4"
                onClick={() => navigate(backPath)}
            >
                <i className="bi bi-arrow-left me-2"></i> {backLabel}
            </button>

            <div className="card shadow-lg">
                <div className="row g-0">
                    {/* Image Gallery */}
                    <div className="col-md-6">
                        {images.length > 0 ? (
                            <div className="position-relative" style={{ height: "500px" }}>
                                <img
                                    src={images[currentImageIndex].image}
                                    className="w-100 h-100"
                                    alt={tour.title}
                                    style={{ objectFit: "cover" }}
                                />

                                {/* Image Navigation */}
                                {images.length > 1 && (
                                    <>
                                        <button
                                            className="btn btn-light position-absolute top-50 start-0 translate-middle-y ms-3"
                                            onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                                            style={{ opacity: 0.8 }}
                                        >
                                            <i className="bi bi-chevron-left"></i>
                                        </button>
                                        <button
                                            className="btn btn-light position-absolute top-50 end-0 translate-middle-y me-3"
                                            onClick={() => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                                            style={{ opacity: 0.8 }}
                                        >
                                            <i className="bi bi-chevron-right"></i>
                                        </button>

                                        {/* Image Indicators */}
                                        <div className="position-absolute bottom-0 start-50 translate-middle-x mb-3 d-flex gap-2">
                                            {images.map((_, index) => (
                                                <button
                                                    key={index}
                                                    className={`btn btn-sm ${index === currentImageIndex ? 'btn-primary' : 'btn-light'}`}
                                                    style={{ width: '10px', height: '10px', padding: 0, borderRadius: '50%' }}
                                                    onClick={() => setCurrentImageIndex(index)}
                                                />
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>
                        ) : (
                            <div className="bg-secondary text-white d-flex align-items-center justify-content-center" style={{ height: "500px" }}>
                                <div className="text-center">
                                    <i className="bi bi-image" style={{ fontSize: "3rem" }}></i>
                                    <p className="mt-2">No Images Available</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Tour Details */}
                    <div className="col-md-6">
                        <div className="card-body p-5">
                            {/* Country Badge */}
                            <div className="mb-3">
                                <span className="badge bg-primary me-2">
                                    <i className="bi bi-geo-alt-fill me-1"></i> {tour.country}
                                </span>
                                <span className="badge bg-secondary">
                                    <i className="bi bi-clock-fill me-1"></i> {tour.duration_days} дней
                                </span>
                            </div>

                            <h1 className="mb-3" style={{ fontSize: "2rem", fontWeight: "800" }}>{tour.title}</h1>

                            <p className="text-muted mb-2">
                                <i className="bi bi-geo-alt me-2"></i>
                                <strong>Город:</strong> {tour.city}
                            </p>

                            {tour.rating > 0 && (
                                <p className="text-muted mb-4">
                                    <i className="bi bi-star-fill text-warning me-2"></i>
                                    <strong>Рейтинг:</strong> {tour.rating} / 5
                                </p>
                            )}

                            <hr className="my-4" />

                            <h4 className="mb-3">Описание</h4>
                            <p className="text-secondary mb-4" style={{ lineHeight: "1.8" }}>
                                {tour.description}
                            </p>

                            <hr className="my-4" />

                            {/* Price Section */}
                            <div className="mb-4 p-4 bg-light rounded-3">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <p className="text-muted mb-1 small">Цена за человека</p>
                                        <h3 className="mb-0 fw-bold text-secondary">
                                            {tour.price} ₽
                                        </h3>
                                    </div>
                                    <div className="text-end">
                                        <p className="text-muted mb-1 small">Итоговая цена</p>
                                        <h2 className="mb-0 fw-bold" style={{
                                            background: 'linear-gradient(135deg, #0F172A 0%, #F97316 100%)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text'
                                        }}>
                                            {tour.price * personCount} ₽
                                        </h2>
                                    </div>
                                </div>

                                <div className="mt-3 pt-3 border-top">
                                    <label className="form-label text-muted small mb-2">Количество человек</label>
                                    <div className="d-flex align-items-center">
                                        <button
                                            className="btn btn-outline-secondary"
                                            onClick={() => setPersonCount(prev => Math.max(1, prev - 1))}
                                            disabled={personCount <= 1}
                                        >
                                            <i className="bi bi-dash"></i>
                                        </button>
                                        <span className="mx-3 fw-bold fs-5" style={{ minWidth: '30px', textAlign: 'center' }}>
                                            {personCount}
                                        </span>
                                        <button
                                            className="btn btn-outline-secondary"
                                            onClick={() => setPersonCount(prev => prev + 1)}
                                        >
                                            <i className="bi bi-plus"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="d-grid gap-3">
                                <button
                                    className="btn btn-success btn-lg"
                                    onClick={() => {
                                        import("../api/bookingsApi").then(({ addToCart }) => {
                                            addToCart({
                                                tour: tour.id,
                                                persons_count: personCount,
                                                start_date: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split('T')[0],
                                                total_price: tour.price * personCount
                                            }).then(() => alert("Добавлено в корзину!"));
                                        });
                                    }}
                                >
                                    <i className="bi bi-cart-plus me-2"></i> Добавить в корзину
                                </button>
                                {!favorites.includes(parseInt(id)) && (
                                    <button
                                        className="btn btn-outline-danger btn-lg"
                                        onClick={() => {
                                            import("../api/favoritesApi").then(({ addFavorite }) => {
                                                addFavorite(tour.id)
                                                    .then(() => {
                                                        alert("Добавлено в избранное!");
                                                        setFavorites([...favorites, tour.id]);
                                                    })
                                                    .catch((err) => {
                                                        console.error(err);
                                                        alert("Failed to add. " + (err.response?.data ? JSON.stringify(err.response.data) : "Please login."));
                                                    });
                                            });
                                        }}
                                    >
                                        <i className="bi bi-heart me-2"></i> В избранное
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

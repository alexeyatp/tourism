import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getFavorites, removeFavorite } from "../api/favoritesApi";

export default function FavoritesPage() {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchFavorites();
    }, []);

    const fetchFavorites = async () => {
        try {
            const response = await getFavorites();
            setFavorites(response.data);
        } catch (err) {
            console.error("Failed to fetch favorites", err);
            setError("Failed to load favorites. Please log in.");
        } finally {
            setLoading(false);
        }
    };

    const handleRemove = async (id) => {
        try {
            await removeFavorite(id);
            setFavorites(favorites.filter(fav => fav.id !== id));
        } catch (err) {
            console.error("Failed to remove favorite", err);
            alert("Failed to remove favorite");
        }
    };

    if (loading) return <div className="container mt-5">Loading...</div>;
    if (error) return <div className="container mt-5 alert alert-danger">{error}</div>;

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-5">Избранное</h2>
            {favorites.length === 0 ? (
                <div className="alert alert-info text-center">У вас пока нет избранных туров.</div>
            ) : (
                <div className="row">
                    {favorites.map((fav) => (
                        <div key={fav.id} className="col-md-4">
                            <div className="card h-100">
                                {fav.tour_details.images && fav.tour_details.images.length > 0 ? (
                                    <img src={fav.tour_details.images[0].image} className="card-img-top" alt={fav.tour_details.title} />
                                ) : (
                                    <div className="card-img-top bg-secondary d-flex align-items-center justify-content-center text-white">
                                        No Image
                                    </div>
                                )}
                                <div className="card-body d-flex flex-column">
                                    <h5 className="card-title">{fav.tour_details.title}</h5>
                                    <p className="card-text flex-grow-1">{fav.tour_details.description.substring(0, 100)}...</p>
                                    <div className="d-flex justify-content-between align-items-center mt-3">
                                        <span className="fw-bold text-primary">{fav.tour_details.price} ₽</span>
                                        <div>
                                            <Link to={`/tours/${fav.tour}?from=favorites`} className="btn btn-sm btn-outline-primary me-2">Подробнее</Link>
                                            <button
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => handleRemove(fav.id)}
                                            >
                                                Удалить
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
    );
}
